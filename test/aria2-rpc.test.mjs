import assert from "node:assert/strict";
import { atob } from "node:buffer";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { URL } from "node:url";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../（改）网盘直链下载助手.user.js", import.meta.url), "utf8");
const link = "https://files.example/data?sign=abc%2Bdef&n=1";
const name = "测试文件 01.zip";

function setup() {
	const values = new Map();
	const calls = [];
	const env = {
		window: {}, document: {}, unsafeWindow: { console: {} }, atob,
		location: new URL("https://drive.uc.cn/"), navigator: { userAgent: "browser" },
		$: () => ({}), Swal: { mixin: () => ({}) }, GM_info: {},
		GM_getValue: key => values.get(key),
		GM_setValue: (key, value) => values.set(key, value),
		GM_xmlhttpRequest(options) {
			const request = JSON.parse(options.data);
			calls.push({ ...options, request });
			const response = { jsonrpc: "2.0", id: request.id, result: "0123456789abcdef" };
			options.onload({ status: 200, response });
		}
	};
	// 只在测试上下文中替换页面启动入口，直接运行用户脚本的配置和推送代码。
	runInNewContext(source.replace("main.init();", "window.api = { base, download };"), env);
	const { base, download } = env.window.api;
	base.initDefaultConfig();
	const mdm = values.get("setting_mdm_rpc")[0];
	const send = (type = "mdm", headers = {}) => download.tools.sendTo.aria2(link, name, headers, type);
	return { calls, env, mdm, send };
}

test("MDM 必须提供密钥，配置与无密钥的 Aria2 相互独立", async () => {
	const { calls, mdm, send } = setup();
	assert.equal(await send(), "fail");
	assert.equal(calls.length, 0);
	mdm.token = "test-secret";
	assert.equal(await send(), "success");
	assert.equal(await send("aria2"), "success");
	assert.equal(calls[0].url, "http://127.0.0.1:6800/jsonrpc");
	assert.equal(calls[0].request.params[0], "token:test-secret");
	assert.equal(calls[0].request.params[2].split, undefined);
	assert.equal(calls[0].request.params[2].dir, undefined);
	assert.equal(calls[1].url, "http://localhost:16800/jsonrpc");
	assert.deepEqual(calls[1].request.params[0], [link]);
});

test("MDM 传递签名直链、文件名、请求头、目录和连接数", async () => {
	const { calls, mdm, send } = setup();
	Object.assign(mdm, { token: "test-secret", port: "6801", connections: "8", dir: "/downloads" });
	const headers = { "user-agent": "CloudClient", referer: "https://cloud.example/", cookie: "session=test" };
	assert.equal(await send("mdm", headers), "success");
	const [call] = calls;
	assert.equal(call.url, "http://127.0.0.1:6801/jsonrpc");
	assert.equal(call.anonymous, true);
	assert.equal(call.request.method, "aria2.addUri");
	const [token, urls, options] = call.request.params;
	assert.equal(token, "token:test-secret");
	assert.deepEqual(urls, [link]);
	assert.equal(options.out, name);
	assert.equal(options.dir, mdm.dir);
	assert.equal(options.split, "8");
	assert.equal(options["max-connection-per-server"], "8");
	assert.equal(options["user-agent"], "CloudClient");
	assert.equal(options.referer, headers.referer);
	assert.ok(options.header.includes("Cookie: session=test"));
});

test("MDM 单个任务超时、鉴权失败或网络异常时，后续任务仍能推送", async () => {
	const { env, mdm, send } = setup();
	mdm.token = "test-secret";
	const replies = [
		req => req.ontimeout(),
		req => req.onload({ status: 200, response: { id: JSON.parse(req.data).id, error: { message: "Unauthorized" } } }),
		() => { throw new Error("network error"); },
		env.GM_xmlhttpRequest
	];
	env.GM_xmlhttpRequest = req => replies.shift()(req);
	const results = await Promise.all([send(), send(), send(), send()]);
	assert.deepEqual(results, ["fail", "fail", "fail", "success"]);
});
