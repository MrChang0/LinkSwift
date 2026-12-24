// @include metadata.js

/**
 * @name LinkSwift
 * @template （改）网盘直链下载助手
 * @author 油小猴
 * @author hmjz100
 * @namespace github.com/hmjz100
 * @description  一个基于 JavaScript 盘的文件下载地址获取工具  支持 百度网盘/阿里云盘/中国移动云盘/天翼云盘/迅雷云盘/夸克网盘/UC网盘/123云盘 九大网盘  代码改自 “网盘直链下载助手”，作者油小猴
 * @version 1.1.4
 * @license AGPL-3.0-or-later
 * @see {@link https://github.com/hmjz100/LinkSwift/ Github 仓库}
 */
(function linkSwift($) {
	// 严格模式，确保代码安全执行，不越界
	"use strict";
	// unsafeWindow 检测，适用于 Via 这类无 unsafeWindow 的浏览器
	if (typeof (unsafeWindow) === "undefined") window.unsafeWindow = window;
	// 重复执行检测，适用于部分浏览器；出自 “Via 轻插件”，作者谷花泰
	const key = encodeURIComponent("LinkSwift:主代码"); if (window[key]) return; window[key] = true;

	// @include core/state.js

	// @include ui/messages.js

	// @include config.js

	/**
	 * 基础工具集合
	 * @author 油小猴
	 * @author hmjz100
	 */
	const base = {
		// @members core/common.mjs

		// @members core/http.mjs

		// @members download/engine.mjs

		// @members download/rpc.mjs

		// @members download/tasks.mjs

		// @members core/serialization.mjs


		// @members ui/theme.mjs

		// @members core/helpers.mjs

		// @members core/settings.mjs

		// @members ui/settings.mjs

		// @members ui/changelog.mjs

		// @members ui/events.mjs

		// @members ui/styles.mjs

		// @members ui/dialogs.mjs

		// @members core/dom.mjs
	};

	// 下载函数
	const download = {
		// @members download/view.mjs
		tools: {
			convertTo: {
				// @members download/commands.mjs
			},
			sendTo: {
				// @members download/clients/idm.mjs
				// @members download/clients/aria2.mjs
				// @members download/clients/bitcomet.mjs
				// @members download/clients/abdm.mjs
			},
		},
	}

	// @include providers/baidu.js
	// @include providers/baidu-auth.js

	// @include providers/aliyun.js

	// @include providers/mcloud.js

	// @include providers/tcloud.js

	// @include providers/xunlei.js

	// @include providers/guangya.js

	// @include providers/quark.js

	// @include providers/uc.js

	// @include providers/123pan.js

	// @include core/app.js

	base.console = Object.fromEntries(Object.entries(console).filter(([, value]) => typeof value === "function").map(([key, value]) => [key, value.bind(console)]));
	unsafeWindow.console.clear = new Function(base.decodeBase("Y29uc29sZS5sb2coIiVj5bey5riF6Zmk5o6n5Yi25Y+wIiwgImNvbG9yOmdyYXk7Zm9udC1zdHlsZTppdGFsaWMiKTs="));
	main.init();

	// 这是啥？我不到啊
	function idontknow(input) {
		const charArray = input.split("");
		// 这是 Fisher-Yates 洗牌算法的实现
		for (let i = charArray.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[charArray[i], charArray[j]] = [charArray[j], charArray[i]];
		}
		return charArray.join("");
	}
})($ ?? jQuery);
