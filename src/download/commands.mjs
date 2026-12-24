export default {
				/**
				 * 生成 cURL 下载命令
				 * @author 油小猴
				 * @author hmjz100
				 * @description 根据终端类型生成对应 curl 命令，支持断点续传，自动处理文件名特殊字符
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Object} [headers] - 请求头对象（可选）
				 * @returns {String} 编码后的 curl 命令字符串
				 */
				curl(link, filename, headers) {
					const terminal = base.getValue("setting_curl_terminal");
					filename = base.fixFilename(filename);
					headers = base.standHeaders(headers, true, false);
					let headerStr = "";
					if (headers && base.isType(headers) === "object") {
						const parts = [];
						for (const [key, value] of Object.entries(headers)) {
							// 转义双引号以防止命令行注入/语法错误
							const safeValue = String(value).replace(/"/g, '\\"');
							parts.push(`-H "${key}: ${safeValue}"`);
						}
						if (parts.length > 0) {
							headerStr = " " + parts.join(" ");
						}
					}
					return `${terminal !== "wp" ? "curl" : "curl.exe"} -L -C - "${link}" -o "${filename}"${headerStr}`;
				},
				/**
				 * 生成 Aria2 下载命令
				 * @author 油小猴
				 * @author hmjz100
				 * @description 将地址转换为 Aria2 格式命令，自动处理文件名特殊字符
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Object} [headers] - 请求头对象（可选）
				 * @returns {String} 编码后的 aria2c 命令字符串
				 */
				aira2(link, filename, headers) {
					filename = base.fixFilename(filename);
					headers = base.standHeaders(headers, true, false);
					let headerStr = "";
					if (headers && base.isType(headers) === "object") {
						const parts = [];
						for (const [key, value] of Object.entries(headers)) {
							// 转义内部双引号
							const safeValue = String(value).replace(/"/g, '\\"');
							parts.push(`--header="${key}: ${safeValue}"`);
						}
						if (parts.length > 0) {
							headerStr = " " + parts.join(" ");
						}
					}
					return `aria2c "${link}" --out "${filename}"${headerStr}`;
				},
				/**
				 * 生成 BC 协议下载地址
				 * @author 油小猴
				 * @author hmjz100
				 * @description 将地址转换为 BC 协议格式，自动处理 URL 编码
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Object} [headers] - 请求头对象（可选）
				 * @param {Array} [config] - 自定义参数（可选）
				 * @returns {String} 编码后的 BC 协议 URL
				 */
				bitcomet(link, filename, headers, config) {
					filename = base.fixFilename(filename);
					headers = base.standHeaders(headers, true, false);
					const data = new URLSearchParams();
					if (headers && base.isType(headers) === "object") for (const [key, value] of Object.entries(headers)) {
						switch (key.toLowerCase()) {
							case "referer": data.set("referrer", value); break;
							case "user-agent": data.set("user_agent", value); break;
							case "cookie": data.set("cookie", value); break;
							default: break;
						}
					}
					if (config && base.isType(config) === "object") for (const [key, value] of Object.entries(config)) data.set(key, value);
					const extraParams = data.toString();
					const bc = `AA/${encodeURIComponent(filename)}/?url=${encodeURIComponent(link)}${extraParams ? ("&" + extraParams) : ""}ZZ`;
					return `bc://http/${base.encodeBase(bc)}`;
				},
};
