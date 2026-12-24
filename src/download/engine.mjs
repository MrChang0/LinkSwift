export default {
		/**
		 * 下载文件
		 * @author hmjz100
		 * @description 发送 GET 请求，一般用于文件下载，支持进度监控、自动重试、断点续传、非断回退
		 * @param {String} url - 请求地址
		 * @param {Object} headers - 请求头配置
		 * @param {Number} [size=0] - 响应类型
		 * @param {Object} [extra] - 附加参数（必须 `name`、`index`、`size` 属性；可选 `thread`、`retry` 属性）
		 * @returns {Promise} 包含响应数据的 `Promise` 对象
		 */
		async download(url, headers, extra) {
			headers = this.standHeaders(headers);
			// 初始化全局共享状态
			this.download.active = this.download.active || 0; // 全局活跃线程数
			this.download.taskCount = this.download.taskCount || 0; // 当前正在运行的 download 任务数
			const global_maxThreads = 30; // 整个允许的最大并发数

			if (extra) base.console.info(`【LinkSwift】Download\n收到数据：`, extra);
			if (!extra || !extra.index || !extra.name || !extra.size) throw new Error("extra 缺少内容。");

			const status = {
				aborted: false,
				requests: new Set(),
				results: [],
				active: 0,
				maxSpeed: 0,
				lastSampleTime: Date.now(),
				lastSampleLoaded: 0,
				currentSpeed: 0,
				totalLoaded: 0
			};

			const promise = new Promise((resolve, reject) => {
				(async () => {
					this.download.taskCount++; // 任务进入

					try {
						const finalHead = await base.getFinal(url, headers, false, false).catch(reject);
						if (!finalHead) return;
						url = finalHead.finalUrl;

						const responseHeaders = finalHead.responseHeaders;
						let size = parseInt(extra.size || responseHeaders?.["Content-Length"] || 0, 10);
						if (responseHeaders?.["Content-Range"]) {
							size = parseInt((responseHeaders["Content-Range"]?.match(/\/(\d+)$/)?.[1] || size), 10); // bytes 0-0/[xxx]
						}
						if (Math.abs(size - extra.size) > 1024) reject(finalHead); // 大小相差太大，舍弃

						if (!status.aborted && typeof extra?.onProgress === "function") extra.onProgress({
							progress: 0,
							loaded: 0,
							total: size,
							speed: 0,
							speedText: `${base.sizeFormat(0)}/s`,
							etaText: base.rtimeFormat(NaN)
						});

						if (!(finalHead.status >= 200 && finalHead.status < 400)) return reject(finalHead);
						if (finalHead.status == 204 && finalHead.statusText === "IDM") return reject(finalHead);

						const supportRange = finalHead.status == 206 && (responseHeaders?.["Accept-Ranges"]?.includes("bytes") || responseHeaders?.["Content-Range"]?.includes("bytes"));

						if (!!supportRange || size > 0) {
							base.console.info(`【LinkSwift】Download(Start)\n文件名称：${extra.name}\n断点续传：支持`);

							const maxRetry = extra.retry || 10;
							let index = 0;
							let offset = 0;

							const worker = async () => {
								const minChunk = extra.minChunk || 128 * 1024; // 最小 128KB，避免过度碎片化
								const absoluteMaxChunk = extra.maxChunk || 30 * 1024 * 1024; // 放宽最大限制到 30MB

								// 初始探测块大小：从较小的基准开始（例如 256KB）
								let chunk = Math.min(256 * 1024, absoluteMaxChunk);

								while (offset < size && !status.aborted) {
									// 如果全局线程满了，且当前任务已经抢到了 1 条以上的线程，则 “让路” 给后来的任务
									const fairShare = Math.max(1, Math.floor(global_maxThreads / this.download.taskCount));
									while (!status.aborted && this.download.active >= global_maxThreads && status.active >= fairShare) {
										await new Promise(r => setTimeout(r, 200));
									}

									if (status.aborted || offset >= size) break;

									const _index = index++;
									const start = offset;
									const end = Math.min(start + chunk - 1, size - 1);
									const _size = end - start + 1;
									offset += _size;

									let attempt = 0;
									let success = false;
									let duration = 0.1; // 默认防除 0
									let resData;

									while (attempt <= maxRetry && !status.aborted && !success) {
										status.active++;
										this.download.active++;

										try {
											let startTime = Date.now();
											let lastLoaded = 0;

											resData = await new Promise((s, j) => {
												const xhr = base.xmlHttpRequest({
													method: "GET", url, headers: { ...headers, "Range": `bytes=${start}-${end}` }, responseType: "arraybuffer", anonymous: false,
													onloadstart() {
														startTime = Date.now(); // 拿到首字节开始为当前块计时
													},
													onprogress: (progress) => {
														const delta = progress.loaded - lastLoaded;
														status.totalLoaded += delta; // 累加到全局已存载
														lastLoaded = progress.loaded;

														const now = Date.now();
														const sampleDuration = (now - status.lastSampleTime) / 1000;

														// 采样频率控制
														if (sampleDuration >= 0.5) {
															const instantSpeed = (status.totalLoaded - status.lastSampleLoaded) / sampleDuration;

															// 平滑处理速度 (EMA)
															status.currentSpeed = status.currentSpeed === 0
																? instantSpeed
																: status.currentSpeed * 0.4 + instantSpeed * 0.6;

															// 计算剩余时间 (ETA)
															const remainSize = size - status.totalLoaded;
															const etaSeconds = status.currentSpeed > 0 ? remainSize / status.currentSpeed : 0;

															// 更新采样锚点
															status.lastSampleTime = now;
															status.lastSampleLoaded = status.totalLoaded;

															// 回传给业务层
															if (!status.aborted && typeof extra?.onProgress === "function") extra.onProgress({
																progress: size > 0 ? Math.min(100, status.totalLoaded * 100 / size) : 0,
																loaded: status.totalLoaded,
																total: size,
																speed: status.currentSpeed,
																speedText: `${base.sizeFormat(status.currentSpeed)}/s`,
																etaText: base.rtimeFormat(etaSeconds)
															});
														}
													},
													onload: (load) => {
														status.requests.delete(xhr);
														if (load.status == 204 && load.statusText === "IDM") return j(load);
														if (load.status >= 200 && load.status < 300) s(load.response);
														else j(load);
													},
													onerror: (error) => {
														status.requests.delete(xhr);
														j(error);
													}
												});
												status.requests.add(xhr);
											});

											duration = (Date.now() - startTime) / 1000 || 0.05;
											status.results.push({ index: _index, data: resData });
											success = true;

										} catch (e) {
											// 发生错误通常是断流，强制将下一次计算的 chunk 缩小一半，避免死磕
											chunk = Math.max(minChunk, Math.floor(chunk * 0.5));

											await new Promise(r => {
												const timer = setTimeout(r, 1000 * attempt);
												if (status.aborted) {
													clearTimeout(timer);
													r();
												}
											});
											attempt++;
											if (attempt > maxRetry) throw e;
										} finally {
											status.active--;
											this.download.active--;
										}
									}

									if (success) {
										// 动态比例探测
										const speed = _size / duration; // 当前块测算速度 (Bytes/s)
										const targetDuration = extra.duration || 2.0; // 目标：希望每个块耗时 2 秒钟下载完

										// 根据当前真实速度，推算如果要恰好耗时 2 秒，下一个块应该多大
										let nextOptimalChunk = speed * targetDuration;

										// 涨跌幅限制，防止网络突发波动导致 chunk 暴增或暴跌
										// 一次最多涨 2 倍，最多跌至 1/3
										nextOptimalChunk = Math.min(nextOptimalChunk, chunk * 2.0);
										nextOptimalChunk = Math.max(nextOptimalChunk, chunk * 0.33);

										// 平滑滤波：历史值占 40%，新预测占 60% (倾向于较快响应网络变化)
										chunk = Math.floor(chunk * 0.4 + nextOptimalChunk * 0.6);

										// 最终安全边界钳制
										chunk = Math.max(minChunk, Math.min(absoluteMaxChunk, chunk));

										// 记录最高速度
										status.maxSpeed = Math.max(status.maxSpeed, speed);
									}
								}
							};

							// 启动当前任务的并发线程，单任务最高 3 个
							const maxThreads = Math.min(extra.thread || 3, global_maxThreads);
							await Promise.all(Array(maxThreads).fill(0).map(worker));

							if (status.aborted) return;
							if (!status.aborted && typeof extra?.onProgress === "function") extra.onProgress({
								progress: 100,
								loaded: size,
								total: size,
								speed: 0,
								speedText: `${base.sizeFormat(0)}/s`,
								etaText: base.rtimeFormat(0)
							});

							await new Promise(resolve => setTimeout(resolve, 0));
							status.results.sort((a, b) => a.index - b.index);

							// 分段提取数据
							async function getBlobData(results) {
								const dataList = [];
								const batchSize = 100; // 每处理 100 个分块释放一次主线程
								for (let i = 0; i < results.length; i++) {
									dataList.push(results[i].data);
									if (i % batchSize === 0) {
										await new Promise(resolve => setTimeout(resolve, 0));
									}
								}
								return dataList;
							};

							const finalData = await getBlobData(status.results);
							status.results = null; // 释放内存引用

							resolve({
								status: 200,
								statusText: "Ok!",
								readyState: 4,
								response: new Blob(finalData),
								finalUrl: url
							});
						} else {
							// 不支持 Range，回退
							const xhr = base.xmlHttpRequest({
								method: "GET", url, headers, responseType: "blob", anonymous: false,
								onprogress: (progress) => {
									if (status.aborted) return;

									// 同步全局已存载量，单线程模式下 progress.loaded 就是已存载的总量
									status.totalLoaded = progress.loaded;

									// 频率控制
									const now = Date.now();
									const sampleDuration = (now - (status.lastSampleTime || now)) / 1000;

									if (sampleDuration >= 0.5 || !status.lastSampleTime) {
										// 计算瞬时速度
										const instantSpeed = (status.totalLoaded - (status.lastSampleLoaded || 0)) / (sampleDuration || 1);

										// 平滑处理速度 (EMA)
										status.currentSpeed = !status.currentSpeed
											? instantSpeed
											: status.currentSpeed * 0.4 + instantSpeed * 0.6;

										// 计算剩余时间 (ETA)
										const total = progress.total || size; // 优先用服务器返回的 total
										const remainSize = total - status.totalLoaded;
										const etaSeconds = status.currentSpeed > 0 ? remainSize / status.currentSpeed : 0;

										// 更新采样锚点
										status.lastSampleTime = now;
										status.lastSampleLoaded = status.totalLoaded;

										// 回传给业务层
										if (typeof extra?.onProgress === "function") {
											extra.onProgress({
												progress: (status.totalLoaded * 100 / total),
												loaded: status.totalLoaded,
												total: total,
												speed: status.currentSpeed,
												speedText: `${base.sizeFormat(status.currentSpeed)}/s`,
												etaText: base.rtimeFormat(etaSeconds)
											});
										}
									}
								},
								onload: (load) => {
									if (status.aborted) return;
									if (typeof extra?.onProgress === "function") extra.onProgress({
										progress: 100,
										loaded: size,
										total: size,
										speed: 0,
										speedText: `${base.sizeFormat(0)}/s`,
										etaText: base.rtimeFormat(0)
									});
									resolve(load);
								},
								onerror: (error) => reject(error)
							});
							status.requests.add(xhr);
						}
					} catch (e) {
						status.aborted = true;
						reject(e);
					} finally {
						this.download.taskCount--; // 无论成功失败，任务退出
					}
				})();
			});

			promise.abort = () => {
				status.aborted = true;
				status.requests.forEach(xhr => xhr?.abort?.());
				status.requests.clear();
				status.results = null;
			};

			if (extra.index) temp.request[extra.index] = promise;
			return promise;
		},
};
