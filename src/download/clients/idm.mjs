export default {
				/**
				 * 发送地址到 IDM 下载器
				 * @author hmjz100
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Number} filesize - 文件大小
				 * @param {Object} [headers] - 请求头对象（可选）
				 * @returns {Promise<"success"|"fail">} 发送态结果
				 */
				async idm(link, filename, filesize, headers = {}) {
					const rpc = base.getValue("setting_idm_rpc");
					if (!this.idm.lock) this.idm.lock = Promise.resolve();
					return this.idm.lock = this.idm.lock.then(async () => {
						headers = base.standHeaders(headers);
						if (!this.idm.seq) this.idm.seq = 1;
						const seq = this.idm.seq;
						const time = Date.now();
						const url = `http://127.0.0.1:1001/client/${rpc}?seq=${seq}`;
						const ext = base.getExtension(filename);
						const headersText = Object.entries(headers).map(([key, value]) => `${key}: ${value}`).join("\n") + "\n"; // 坑1：IDM 对 Header 的解码比较死板，最后不加换行不肯解析
						function format(key, val) {
							if (val === undefined || val === null) return "";
							const strVal = String(val);
							const len = new Blob([strVal]).size; // 坑2：使用 blob.size，而不是 length
							let final = `${key}=${len}`;
							if (len > 0) final += `:${strVal}`;
							return final;
						};
						const fields = [
							format(4, ext), // 4: 文件类型
							format(6, link), // 6: 下载地址
							format(7, location.origin), // 7: 来源页面（“该文件来自网页”）
							format(11, headersText), // 11: 请求头
							format(100, filename), // 100: 文件名
							format(122, 4), // 122: 代理
						];
						// 坑3：神秘的请求格式
						// MSG# {请求指示} #13#1# {10241/20xx}(是/否 使用扩展提供的文件信息) : {?}(可能是距离扩展启动的时间?) :0: {当前时间戳} :0:1: {2/1}(是/否 优先弹窗，再获取文件信息) : {文件大小} :0,{表单}(格式如上);
						const data = `MSG#${seq}#13#1#10241:${seq + 1000}:0:${time}:0:1:2:${filesize}:0,${fields.join(",")};`;
						const request = base.post(url, data, {}, "text", false);
						const timeout = new Promise((_, reject) => {
							setTimeout(() => {
								if (request.abort) request.abort();
								reject(new Error("timeout"));
							}, 15 * 1000);
						});
						const res = await Promise.race([request, timeout]);
						if (res && res.endsWith(`${seq}:3;`)) {
							this.idm.seq++;
							return "success";
						};
						return "fail";
					});
				},
};
