export default {
				/**
				 * 发送地址到比特彗星下载器
				 * @author hmjz100
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Array} [headers] - 请求头对象（可选）
				 * @param {Array} [config] - 自定义参数（可选）
				 * @returns {Promise<"success"|"fail">} 发送态结果
				 */
				async bitcomet(link, filename, headers, config) {
					if (!this.bitcomet.lock) this.bitcomet.lock = Promise.resolve();
					return this.bitcomet.lock = this.bitcomet.lock.then(async () => {
						headers = base.standHeaders(headers);
						const list = base.getValue("setting_bitcomet_rpc");
						const selected = list.find(i => i.default);
						const rpc = {
							domain: selected.domain,
							port: selected.port,
							path: selected.path,
							dir: selected.dir,
							authName: selected.authName,
							authPass: selected.authPass,
						};
						const url = `${rpc.domain}:${rpc.port}${rpc.path}`;
						const data = new URLSearchParams();
						data.set("url", link);
						if (rpc.dir !== null && rpc.dir !== "") data.set("save_path", rpc.dir);
						data.set("file_name", filename);
						data.set("connection", 200);
						if (headers && base.isType(headers) === "object") for (const [key, value] of Object.entries(headers)) {
							switch (key.toLowerCase()) {
								case "referer": data.set("referrer", value); break;
								case "user-agent": data.set("user_agent", value); break;
								case "cookie": data.set("cookie", value); break;
								default: break;
							}
						}
						if (config && base.isType(config) === "object") for (const [key, value] of Object.entries(config)) data.set(key, value);
						try {
							const res = await base.post(url, data, {
								"Authorization": `Basic ${base.encodeBase(rpc.authName + ":" + rpc.authPass)}`,
								"Content-Type": "application/x-www-form-urlencoded",
								"Cache-Control": "max-age=0",
								"Origin": `${rpc.domain}:${rpc.port}`,
								"Referer": `${rpc.domain}:${rpc.port}/panel/task_add_httpftp`,
							}, "text", false);
							if (res && res.includes("Add task failed!")) return "fail";
							else return "success";
						} catch {
							return "success";
						}
					});
				},
};
