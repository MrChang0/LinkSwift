export default {
		/**
		 * Cookie 标准化
		 * @author hmjz100
		 * @description 将 Cookie 或 Set-Cookie 解析为统一的键值对对象
		 * @param {String|Array} input - Cookie 字符串或数组
		 * @param {String} type - 头部键名（如 'cookie' 或 'set-cookie'）
		 * @returns {Object} 解析后的键值对对象
		 */
		standCookies(input, type = 'cookie') {
			if (!input) return {};
			const cookies = {};
			const lines = Array.isArray(input) ? input : [input];
			const isSetCookie = type.includes('set-cookie');
			// 拆分可能被逗号合并的多个 Cookie 块
			const blocks = lines.flatMap(line => line.split(','));
			blocks.forEach(block => {
				const parts = block.split(';');
				if (isSetCookie) {
					// Set-Cookie，第一项永远是真实的 Cookie 名值对
					const mainPair = parts[0].trim();
					if (!mainPair.includes('=')) return;
					const [key, ...valueParts] = mainPair.split('=');
					const trimmedKey = key.trim();
					// 兜底，排除极少数非标准后端把控制属性写在开头的情况
					if (/^(path|domain|expires|max-age|samesite|secure|httponly)$/i.test(trimmedKey)) return;
					cookies[trimmedKey] = valueParts.join('=').trim();
				} else {
					// 普通 Cookie，每一个分号隔开的都是真实的键值对
					parts.forEach(part => {
						if (!part.includes('=')) return;
						const [key, ...valueParts] = part.split('=');
						cookies[key.trim()] = valueParts.join('=').trim();
					});
				}
			});
			return cookies;
		},
		/**
		 * 头标准化
		 * @author hmjz100
		 * @description 标准化头键名（大驼峰），同名键转数组，Cookie 类头部格式化为对象
		 * @param {String|Object} headers - 请求头文本或对象
		 * @param {Boolean} withServer - 是否添加默认头字段
		 * @param {Boolean} withOrigin - 是否添加来源头字段
		 * @param {Boolean} withCookie - 是否格式化 Cookie 字段
		 * @returns {Object} 标准化后的 Headers
		 */
		standHeaders(headers = {}, withServer = true, withOrigin = true, withCookie = false) {
			if (!headers) return {};
			// 统一数据源，转换为纯粹的键值数组 [ [key, value], [key, value] ]
			const pairs = [];
			if (typeof headers === 'string') {
				headers.split(/[\r\n]+/).forEach(line => {
					if (!line.includes(':')) return;
					const [key, ...valParts] = line.split(':');
					pairs.push([key, valParts.join(':')]);
				});
			} else {
				for (const key in headers) {
					const val = headers[key];
					// 如果值是纯对象（非数组），转字符串
					const value = (typeof val === 'object' && !Array.isArray(val)) ? JSON.stringify(val) : val;
					pairs.push([key, value]);
				}
			}
			const newHeaders = {};
			// 处理大驼峰转换和同名键合并
			pairs.forEach(([key, value]) => {
				const normKey = key.trim().toLowerCase().split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join("-");
				const valStr = typeof value === 'string' ? value.trim() : value;
				if (newHeaders[normKey]) {
					newHeaders[normKey] = [].concat(newHeaders[normKey], valStr);
				} else {
					newHeaders[normKey] = valStr;
				}
			});
			// 格式化 Cookie 属性
			if (withCookie) for (const key in newHeaders) if (key.toLowerCase().includes('cookie')) newHeaders[key] = this.standCookies(newHeaders[key], key.toLowerCase());
			return withServer ? {
				"Accept": "*/*",
				"User-Agent": navigator.userAgent,
				...(withOrigin ? { "Origin": location.origin, "Referer": `${location.origin}/` } : {}),
				...newHeaders
			} : newHeaders;
		},

		/**
		 * Blob 文件下载
		 * @author 油小猴
		 * @description 通过创建临时地址实现文件下载
		 * @param {Blob} blob - 要下载的 Blob 对象
		 * @param {String} filename - 下载时提示保存的文件名
		 */
		blobDownload(blob, filename) {
			if (blob instanceof Blob) {
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = filename;
				a.rel = "noopener"
				a.click();
				URL.revokeObjectURL(url);
			}
		},

		/**
		 * 可跨域 xmlhttpRequest 请求
		 * @author hmjz100
		 * @description 封装 `GreaseMonkey-Compatible_xmlhttpRequest` 实现的跨域请求，与原始函数参数相同，支持回调和 await 两种用法
		 * @param {Object} option - 请求配置对象
		 * @returns {XMLHttpRequest|Promise} 请求对象实例或 Promise
		 */
		xmlHttpRequest(option) {
			const xmlHttpRequest = (typeof GM_xmlhttpRequest === "function") ? GM_xmlhttpRequest : (typeof GM?.xmlHttpRequest === "function") ? GM.xmlHttpRequest : null;
			if (!xmlHttpRequest || base.isType(xmlHttpRequest) !== "function") throw new Error("GreaseMonkey 兼容 XMLHttpRequest 不可用。");
			return xmlHttpRequest({ withCredentials: true, ...option });
		},

		/**
		 * 发送 POST 请求
		 * @author 油小猴
		 * @author hmjz100
		 * @description 一般用于请求 API，支持智能格式化数据、智能编码请求数据
		 * @param {String} url - 请求地址
		 * @param {Object|String} data - 请求数据
		 * @param {Object} headers - 请求头配置
		 * @param {String} [type="json"] - 响应类型（支持 `json`, `blob` 等）
		 * @param {Boolean} [withOrigin=true] - 是否携带跨域信息
		 * @param {Boolean} [full=false] - 是否返回完整请求信息
		 * @returns {Promise} 包含响应数据的 `Promise` 对象
		 */
		async post(url, data, headers, type = "json", withOrigin = true, full = false) {
			let _data = data;
			if (this.isType(data) === "object" || this.isType(data) === "array") {
				data = JSON.stringify(data);
			} else if (this.isType(data) === "urlsearchparams") {
				_data = Object.fromEntries(data);
			}
			headers = this.standHeaders(headers, true, withOrigin);
			headers = { "Accept": "*/*,application/json;charset=utf-8", ...headers };
			let request
			const promise = new Promise((resolve, reject) => {
				request = base.xmlHttpRequest({
					method: "POST", url, headers, data, responseType: type, anonymous: false,
					onloadstart: () => {
						base.console.info("【LinkSwift】Post(start)\n请求地址：" + url + "\n请求数据：", _data, "\n请求头部：", base.standHeaders(headers, false, false, true));
					},
					onload: (res) => {
						// 转换 Headers 到 Object
						const rawHeaders = res.responseHeaders || (request?.getAllResponseHeaders?.() || "") || "";
						res.responseHeaders = base.standHeaders(typeof rawHeaders === 'string' ? rawHeaders.trim() : "", false, false, true);

						if (type === "blob") {
							base.console.info("【LinkSwift】Post(load) Blob\n请求地址：" + url + "\n请求数据：", _data, "\n请求结果：", res);
							resolve(res);
							return;
						}

						// 尝试解析响应
						if (type === "json") {
							res.responseDecode = res.responseText;
							try { res.responseDecode = atob(res.responseDecode) } catch { }
							try { res.responseDecode = escape(res.responseDecode) } catch { }
							try { res.responseDecode = decodeURIComponent(res.responseDecode) } catch { }
							try { res.responseDecode = JSON.parse(res.responseDecode) } catch { }
							if (res.responseDecode === res.responseText) res.responseDecode = null;
							if (this.isType(res.response) === "object") res.responseDecode = res.response;
						}

						base.console.info("【LinkSwift】Post(load)\n请求地址：" + url + "\n请求数据：", _data, "\n请求头部：", base.standHeaders(headers, false, false, true), "\n请求结果：", res);
						resolve(full ? res : res.responseDecode ?? res.response ?? res.responseText);
					},
					onerror: (error) => {
						let msg = "请求失败";
						if (error && typeof error === "object") msg += ": " + JSON.stringify(error, null, 2);
						base.console.error("【LinkSwift】Post(error)\n请求出现错误，可能是网络问题。", error);
						reject(new Error(msg));
					}
				});
			});
			if (request) {
				const methods = Object.getOwnPropertyNames(request).filter(key => typeof request[key] === 'function' && !promise.hasOwnProperty(key) && !['then', 'catch', 'finally'].includes(key)); // 自动收集 request 上的函数属性进行绑定，并能智能排除 Promise 原生方法
				methods.forEach(method => { promise[method] = (...args) => request[method](...args); }); // 动态绑定到 Promise
			}
			return promise;
		},

		/**
		 * 发送 GET 请求
		 * @author 油小猴
		 * @author hmjz100
		 * @description 一般用于请求 API，支持智能格式化数据
		 * @param {String} url - 请求地址
		 * @param {Object} headers - 请求头配置
		 * @param {String} [type="json"] - 响应类型
		 * @param {Boolean} [withOrigin=true] - 是否携带跨域信息
		 * @returns {Promise} 包含响应数据的 `Promise` 对象
		 */
		async get(url, headers, type = "json", withOrigin = true) {
			headers = this.standHeaders(headers, true, withOrigin);
			let request
			const promise = new Promise((resolve, reject) => {
				request = base.xmlHttpRequest({
					method: "GET", url, headers, responseType: type, anonymous: false,
					onloadstart: () => {
						base.console.info("【LinkSwift】Get(start)\n请求地址：" + url + "\n请求头部：", base.standHeaders(headers, false, false, true));
					},
					onload: (res) => {
						// 转换 Headers 到 Object
						const rawHeaders = res.responseHeaders || (request?.getAllResponseHeaders?.() || "") || "";
						res.responseHeaders = base.standHeaders(typeof rawHeaders === 'string' ? rawHeaders.trim() : "", false, false, true);

						if (type === "blob") {
							base.console.info("【LinkSwift】Get(load) Blob\n请求地址：" + url, "\n请求结果：", res);
							resolve(res);
							return;
						}

						// 尝试解析响应
						if (type === "json") {
							res.responseDecode = res.responseText;
							try { res.responseDecode = JSON.parse(res.responseDecode) } catch { }
							if (res.responseDecode === res.responseText) res.responseDecode = null;
							if (this.isType(res.response) === "object") res.responseDecode = res.response;
						}

						base.console.info("【LinkSwift】Get(load)\n请求地址：" + url + "\n请求头部：", headers, "\n请求结果：", res);
						resolve(res.responseDecode ?? res.response ?? res.responseText);
					},
					onerror: (error) => {
						let msg = "请求失败";
						if (error && typeof error === "object") msg += ": " + JSON.stringify(error, null, 2);
						base.console.error("【LinkSwift】Get(error)\n请求出现错误，可能是网络问题。", error);
						reject(new Error(msg));
					}
				});
			});
			if (request) {
				const methods = Object.getOwnPropertyNames(request).filter(key => typeof request[key] === 'function' && !promise.hasOwnProperty(key) && !['then', 'catch', 'finally'].includes(key)); // 自动收集 request 上的函数属性进行绑定，并能智能排除 Promise 原生方法
				methods.forEach(method => { promise[method] = (...args) => request[method](...args); }); // 动态绑定到 Promise
			}
			return promise;
		},
		/**
		 * 发送 HEAD 请求
		 * @author hmjz100
		 * @description 用于获取请求地址返回的请求头，支持智能降级为轻量 GET (`Range: bytes=0-0`、`HEADERS_RECEIVED`)，返回结构化响应头
		 * @param {String} url - 请求地址
		 * @param {Object} headers - 请求头配置
		 * @param {Boolean} usingGET - 是否使用 GET
		 * @returns {Promise} 包含响应数据的 `Promise` 对象
		 */
		async head(url, headers, usingGET) {
			headers = this.standHeaders({ ...headers, "Cache-Control": "no-cache", "Pragma": "no-cache", "If-Modified-Since": "0" });
			return new Promise((resolve, reject) => {
				const method = usingGET ? "Get" : "Head";
				let _aborted = false;
				const request = base.xmlHttpRequest({
					method: method.toUpperCase(), url, headers, anonymous: false, nocache: true, revalidate: true,
					onloadstart: () => {
						base.console.info(`【LinkSwift】Head${usingGET ? " Get" : ""}(start)\n请求地址：${url}\n请求头部：`, base.standHeaders(headers, false, false, true));
					},
					onload(res) {
						if (!_aborted) {
							// 转换 Headers 到 Object
							const rawHeaders = res.responseHeaders || (request?.getAllResponseHeaders?.() || "") || "";
							res.responseHeaders = base.standHeaders(typeof rawHeaders === 'string' ? rawHeaders.trim() : "", false, false, true);

							base.console.info(`【LinkSwift】Head${usingGET ? " Get" : ""}(load)\n请求地址：${res.finalUrl}\n响应状态：${res.status}\n响应内容：`, res);

							// 如果：没用 GET & 没回 Range & 非成功返回 --> 用 HEADERS_RECEIVED 适配
							if (!usingGET && !res.responseHeaders.hasOwnProperty("Range") && !(res.status >= 200 && res.status < 400)) {
								base.head(res.finalUrl, { ...headers, Range: "bytes=0-0" }, true).then(resolve).catch(reject);
								return;
							}

							resolve(res);
						}
					},
					onreadystatechange(res) {
						if (res.readyState === 2) { // HEADERS_RECEIVED
							_aborted = true;
							if (request && request.abort) request.abort(); // 主动停止接收数据，适配某些不给用 HEAD 请求又不肯 range 头部的后端

							// 转换 Headers 到 Object
							const rawHeaders = res.responseHeaders || (request?.getAllResponseHeaders?.() || "") || "";
							res.responseHeaders = base.standHeaders(typeof rawHeaders === 'string' ? rawHeaders.trim() : "", false, false, true);

							base.console.info(`【LinkSwift】Head${usingGET ? " Get" : ""}(load) RS2\n请求地址：${res.finalUrl}\n响应状态：${res.status}\n响应内容：`, res);

							if (!usingGET && !res.responseHeaders.hasOwnProperty("Range") && !(res.status >= 200 && res.status < 400)) {
								base.head(res.finalUrl, { ...headers, Range: "bytes=0-0" }, true).then(resolve).catch(reject);
								return;
							}

							resolve(res);
						}
					},
					onerror(error) {
						if (!_aborted) {
							base.console.error(`【LinkSwift】Head${usingGET ? " Get" : ""}(error)\n请求出现错误，可能是网络问题。`, error);
							reject(error);
						}
					}
				});
			});
		},

		/**
		 * 获取最终重定向
		 * @author 油小猴
		 * @author hmjz100
		 * @description 使用 GET、Head，智能追踪 HTTP 30x 重定向，返回最终访问地址
		 * @param {String} url - 初始请求地址
		 * @param {Object} headers - 请求头配置
		 * @param {Boolean} usingGET - 是否使用 GET
		 * @param {Boolean} returnURL - 是否只返回地址而不是 res
		 * @returns {Promise<String>} 最终地址
		 */
		getFinal(url, headers = {}, usingGET = false, returnURL = true) {
			return this.head(url, headers, usingGET)
				.then(res => {
					if (!res.finalUrl) throw res;
					if (res.status == 204 && res.statusText === "IDM") throw res;

					// 如果是重定向，递归调用
					if (res.status >= 300 && res.status < 400) {
						return this.getFinal(res.finalUrl, headers, usingGET, returnURL);
					}

					// 返回最终结果
					return returnURL ? res.finalUrl : res;
				})
				.catch(err => {
					throw err;
				});
		},
};
