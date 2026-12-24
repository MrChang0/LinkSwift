export default {
				/**
				 * 发送地址到 AB Download Manager 下载器
				 * @author hmjz100
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Array} [headers] - 请求头对象（可选）
				 * @returns {Promise<"success"|"fail">} 发送态结果
				 */
				async abdm(link, filename, headers) {
					if (!this.abdm.lock) this.abdm.lock = Promise.resolve();
					return this.abdm.lock = this.abdm.lock.then(async () => {
						headers = base.standHeaders(headers);
						const list = base.getValue("setting_abdm_rpc");
						const selected = list.find(i => i.default);
						const rpc = {
							domain: selected.domain,
							port: selected.port,
							key: selected.key ?? "",
							dir: selected.dir
						};
						const url = `${rpc.domain}:${rpc.port}/start-headless-download`;
						const data = {
							"downloadSource": {
								"name": filename,
								"description": "LinkSwift",
								"link": link,
								"headers": headers
							},
							"name": filename,
							"startDownload": true
						}
						if (headers?.["Referer"]) data["downloadSource"]["downloadPage"] = headers["Referer"];
						if (rpc.dir) data.folder = rpc.dir;
						const res = await base.post(url, data, { "Content-Type": "application/json;charset=UTF-8", "X-Api-Key": rpc.key }, "text", false);
						if (res === "OK") return "success";
						return "fail";
					});
				},
};
