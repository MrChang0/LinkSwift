export default {
		/**
		 * 调用 Aria2 或 Mister Download Manager 的 JSON-RPC 接口
		 * @author Codex
		 * @description 仅返回 RPC 结果，避免在通用 POST 日志中记录密钥、直链和下载请求头。
		 */
		async requestAria2(type, rpc, method, params = []) {
			const mdm = type === "mdm";
			if (!rpc) return;
			const token = mdm ? rpc.token?.trim() : rpc.token;
			if (mdm && (!token || !/^https?:\/\//i.test(rpc.domain) || !rpc.port || !rpc.path?.startsWith("/"))) return;
			const url = `${rpc.domain}:${rpc.port}${rpc.path}`;
			const id = Date.now();
			if (token) params = [`token:${token}`, ...params];
			return new Promise(resolve => {
				const fail = () => resolve();
				base.xmlHttpRequest({
					method: "POST", url, responseType: "json", timeout: 15000,
					...(mdm ? { anonymous: true, withCredentials: false, redirect: "error" } : { anonymous: false }),
					headers: { "Accept": "application/json", "Content-Type": "application/json;charset=UTF-8" },
					data: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
					onload({ status, response }) {
						if (status !== 200 || response?.id !== id || response.error) return fail();
						resolve(response.result);
					},
					onerror: fail, ontimeout: fail, onabort: fail
				});
			});
		},

		/**
		 * AB Download Manager RPC 服务测试
		 * @author hmjz100
		 * @description 验证 `JSON-RPC` 接口可用性
		 * @param {String} domain - 服务域名
		 * @param {String} port - 服务端口
		 * @returns {Promise<"success"|"fail">} 连接状态结果
		 */
		async testConnectToABDM(domain, port) {
			return new Promise((resolve) => {
				const rpc = { domain, port };
				const url = `${rpc.domain}:${rpc.port}/ping`;
				base.xmlHttpRequest({
					method: "POST", url, headers: {}, data: new Date().getTime(), responseType: "text", anonymous: false,
					onloadstart() {
						base.console.info("【LinkSwift】Post(start) ABDMTest\n请求地址：" + url + "\n请求内容：", new Date().getTime());
					},
					onload(res) {
						base.console.info("【LinkSwift】Post(load) ABDMTest\n请求地址：" + url + "\n请求结果：", res);
						if (!res.response || res.response !== "pong") return resolve("fail");
						resolve("success");
					},
					onerror(error) {
						base.console.error("【LinkSwift】Post(error) ABDMTest\n请求失败", error);
						resolve("fail");
					},
				});
			});
		},
};
