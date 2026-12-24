export default {
				/**
				 * 通过 aria2 RPC 推送到 Aria2 或 Mister Download Manager
				 * @author 油小猴
				 * @author hmjz100
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Object} [headers] - 请求头对象（可选）
				 * @param {"aria2"|"mdm"} [type] - 下载器类型
				 * @returns {Promise<"success"|"fail">} 发送态结果
				 */
				async aria2(link, filename, headers, type = "aria2") {
					const rpc = base.getValue(`setting_${type}_rpc`).find(i => i.default);
					const queues = this.aria2.queues ??= {};
					// 两个下载器分别排队，单个任务失败不影响后续推送。
					const previous = queues[type] || Promise.resolve();
					return queues[type] = previous.then(async () => {
						headers = base.standHeaders(headers);
						const options = {
							out: filename,
							header: Object.entries(headers).map(([key, value]) => `${key}: ${value}`),
							"user-agent": headers["User-Agent"],
							referer: headers.Referer || `${location.origin}/`
						};
						if (rpc.dir) options.dir = rpc.dir;
						if (type === "mdm" && rpc.connections) {
							options.split = rpc.connections;
							options["max-connection-per-server"] = rpc.connections;
						}
						const gid = await base.requestAria2(type, rpc, "aria2.addUri", [[link], options]);
						return typeof gid === "string" && gid ? "success" : "fail";
					}).catch(() => "fail");
				},
};
