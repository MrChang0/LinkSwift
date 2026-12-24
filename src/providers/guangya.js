	/**
	 * 光鸭云盘
	 * @author hmjz100
	 */
	const $guangya = {
		addPageListener() {
			this.getShareToken(true).catch(e => {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[光鸭云盘] 获取分享令牌失败");
			});
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$guangya !== true) return;
			base.adaptiveThemeOverride([
				["#ff6800", temp.color],
				["#F06200", `${temp.color}D0`],
				["#FFA70E", `${temp.color}20`],
				["#FFC30E", `${temp.color}10`],
			], "other");
			// base.addStyle(`${mount}-guangya`, "style", ``);
		},
		svg: `<span class="ant-btn-icon"><span role="img" aria-label="download" class="swangpan-icon swangpan-icon-download"><svg width="1em" height="1em" fill="none" viewBox="0 0 18 18"><path fill="currentColor" d="M13.134 4.25a4.25 4.25 0 0 1 4.25 4.25V12a4.75 4.75 0 0 1-4.75 4.75h-7A4.75 4.75 0 0 1 .884 12V8.5a4.25 4.25 0 0 1 4.25-4.25.75.75 0 0 1 0 1.5 2.75 2.75 0 0 0-2.75 2.75V12a3.25 3.25 0 0 0 3.25 3.25h7a3.25 3.25 0 0 0 3.25-3.25V8.5a2.75 2.75 0 0 0-2.75-2.75.75.75 0 0 1 0-1.5M9 1.25a.75.75 0 0 1 .75.75v9.19l1.72-1.72a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 1 1 1.06-1.06l1.72 1.72V2A.75.75 0 0 1 9 1.25"></path></svg></span></span>`,
		addButton() {
			const $button = $(`<button class="ant-btn ant-btn-primary ant-btn-color-primary ant-btn-variant-solid ant-dropdown-trigger guangya-button pl-button">${this.svg}<span>下载助手</span>
				<ul class="pl-dropdown-menu">
					<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
					<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
					<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
					<li class="pl-button-mode" data-mode="mdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>MDM 下载</span></li>
					<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
					<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
					<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
					<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
					<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
				</ul>
			</button>`);
			base.waitForKeyElements(config.$guangya.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				$button.addClass([...document.querySelector(`[class*="ant-btn css-"]`).className.match(/css-[a-z0-9]+ css-var-[a-z0-9_]+/g) || []].join(' '));
				$button.find(".pl-dropdown-menu").css({ "top": "34px" });
				element.prepend($button);
			});
			base.waitForKeyElements(config.$guangya.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				$button.addClass([...document.querySelector(`[class*="ant-btn css-"]`).className.match(/css-[a-z0-9]+ css-var-[a-z0-9_]+/g) || []].join(' '));
				$button.addClass("ant-btn-lg");
				$button.find(".pl-dropdown-menu").addClass("reverse").css({ "bottom": "46px" });
				element.append($button);
			});
		},
		addInitButton() {
			const $button = $(`<button class="ant-btn ant-btn-primary ant-btn-color-primary ant-btn-variant-solid guangya-button pl-button-init">${this.svg}<span>点我点亮</span></button>`);
			$button.click(base.showInitDialog);
			base.waitForKeyElements(config.$guangya.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				$button.addClass([...document.querySelector(`[class*="ant-btn css-"]`).className.match(/css-[a-z0-9]+ css-var-[a-z0-9_]+/g) || []].join(' '));
				$button.find(".pl-dropdown-menu").css({ "top": "34px" });
				element.prepend($button);
			});
			base.waitForKeyElements(config.$guangya.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				$button.addClass([...document.querySelector(`[class*="ant-btn css-"]`).className.match(/css-[a-z0-9]+ css-var-[a-z0-9_]+/g) || []].join(' '));
				$button.addClass("ant-btn-lg");
				$button.find(".pl-dropdown-menu").css({ "bottom": "46px" });
				element.append($button);
			});
		},
		getToken() {
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取状态~</div>`);
			let credentials = {}, captcha = {};
			for (let i = 0; i < localStorage.length; i++) {
				if (/^credentials_/.test(localStorage.key(i))) {
					credentials = base.getStorage(localStorage.key(i));
					base.setStorage("");
				}
				if (/^captcha_[\w]{16}/.test(localStorage.key(i))) {
					captcha = base.getStorage(localStorage.key(i));
				}
			}
			const deviceid = /(\w{32})/.exec(base.getStorage("deviceid").split(","))[0];
			const token = {
				credentials,
				captcha,
				deviceid
			};
			return token;
		},
		async getShareToken(isWaitForType, token) {
			const url = new URL(window.location.href);

			const shareId = url.pathname.match?.(/\/s\/([^/?#]+)/)?.[1] || null;
			const urlCode = url.searchParams.get('code');

			let code = urlCode;

			if (!urlCode) {
				if (!code && this.getShareToken.code) {
					code = this.getShareToken.code;
				}
				if (!code && isWaitForType) {
					base.waitForKeyElements(`input.ant-input[type=text]`, (element) => {
						if (element.data('code-listener-bound')) return;
						element.data('code-listener-bound', true);
						element.on('input', (e) => {
							const val = e.target.value.trim();
							if (val) this.getShareToken.code = val;
						});
					});
					return;
				}
			}

			const res = await base.post(config.$guangya.api.getShareToken, { "shareId": shareId, "code": code }, { "Authorization": `${token.credentials?.token_type} ${token.credentials?.access_token}`, "Content-Type": "application/json", "X-Captcha-Token": token.captcha.captcha_token, "X-Device-Id": token.deviceid });

			if (res.data?.accessToken) return res.data.accessToken;
			else throw new Error(`提示：<br/>获取分享令牌失败，${res.msg ? "服务器说：" + res.msg + "。" : "刷新后再试试吧~"}`);
		},
		async getFileUrl(item, index, token, shareToken) {
			try {
				let res;
				if (item.downloadUrl) return { index, downloadUrl: item.downloadUrl };
				if (shareToken) {
					res = await base.post(config.$guangya.api.getShareLink, { "fileId": item.fileId, "accessToken": shareToken }, { "Authorization": `${token.credentials?.token_type} ${token.credentials?.access_token}`, "Content-Type": "application/json", "X-Captcha-Token": token.captcha.captcha_token, "X-Device-Id": token.deviceid });
				} else {
					res = await base.post(config.$guangya.api.getLink, { "fileId": item.fileId }, { "Authorization": `${token.credentials?.token_type} ${token.credentials?.access_token}`, "Content-Type": "application/json", "X-Captcha-Token": token.captcha.captcha_token, "X-Device-Id": token.deviceid });
				}

				if (res.data?.signedURL || res.data?.downloadUrl) {
					return { index, downloadUrl: res.data?.signedURL ?? res.data?.downloadUrl };
				} else if (res?.code != null) {
					if (res.code == 9) return { index, downloadUrl: "获取下载地址失败，服务器说：页面验证过期了，刷新后再获取吧~" };
					if (res.code == 103) return { index, downloadUrl: "获取下载地址失败，服务器说：后端 RPC 响应超时。脚本建议：再重新获取一次~" };
					if (res.code == 207) return { index, downloadUrl: "获取下载地址失败，服务器说：分享者未打开免登录下载。请登录后下载~" };
					if (res.code == 254) return { index, downloadUrl: "获取下载地址失败，服务器说：网页端非会员下载文件大小超过限制，请开通会员或使用客户端下载~" };
					return { index, downloadUrl: `获取下载地址失败，${res.msg ? "服务器说：" + res.msg + "。" : "服务器说：" + res.code}` };
				} else {
					return { index, downloadUrl: `获取下载地址失败，${res.msg ? "服务器说：" + res.msg + "。" : "刷新后再试试吧~"}` };
				}
			} catch {
				throw new Error("提示：<br/>请先登录网盘后再刷新页面呢~");
			}
		},
		async getLink() {
			const selects = await this.getSelectedList().catch(() => []);
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => item.resType == 2)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			if (temp.page === "home") {
				const token = this.getToken();
				const batchSize = 15;
				let proc = 0;
				$doc.find(".loading-popup .loading-title").html(`地址获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
				for (let i = 0; i < selects.length; i += batchSize) {
					const batch = selects.slice(i, i + batchSize);
					const queue = [];
					batch.forEach((item, localIndex) => {
						const globalIndex = i + localIndex;
						queue.push(this.getFileUrl(item, globalIndex, token)
							.then(val => {
								proc++;
								$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
								return val;
							}));
					});
					const res = await Promise.all(queue).catch(e => {
						if (e instanceof Error) throw e;
						throw new Error(e?.message || base.toString(e) || "[光鸭云盘] 获取文件下载地址失败");
					});
					res.forEach(val => {
						selects[val.index].downloadUrl = val.downloadUrl;
					});
					await base.sleep(1000);
				}
			} else if (temp.page === "share") {
				const token = this.getToken();
				const shareToken = await this.getShareToken(false, token).catch(e => {
					if (e instanceof Error) throw e;
					throw new Error(e?.message || base.toString(e) || "[光鸭云盘] 获取分享令牌失败");
				});
				const batchSize = 15;
				let proc = 0;
				$doc.find(".loading-popup .loading-title").html(`地址获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
				for (let i = 0; i < selects.length; i += batchSize) {
					const batch = selects.slice(i, i + batchSize);
					const queue = [];
					batch.forEach((item, localIndex) => {
						const globalIndex = i + localIndex;
						queue.push(this.getFileUrl(item, globalIndex, token, shareToken)
							.then(val => {
								proc++;
								$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
								return val;
							}));
					});
					const res = await Promise.all(queue).catch(e => {
						if (e instanceof Error) throw e;
						throw new Error(e?.message || base.toString(e) || "[光鸭云盘] 获取文件下载地址失败");
					});
					res.forEach(val => {
						selects[val.index].downloadUrl = val.downloadUrl;
					});
					await base.sleep(1000);
				}
			} else {
				throw new Error("提示：<br/>页面错误~");
			}
			temp.files = [selects, {
				get: {
					dir: v => v.resType == 2,
					name: v => v.fileName,
					size: v => v.fileSize,
					link: v => v.downloadUrl,
				},
				headers: {
					"User-Agent": config.$guangya.api.ua.downloadLink
				},
				convert: {},
				dom: {
					tooltip: config.$guangya.dom,
					download: {
						error: (error) => {
							if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
							if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
							if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
						}
					}
				}
			}];
			base.showMainDialog(config.base.dom.method[temp.mode].title, download.generateDOM(), config.base.dom.method[temp.mode].footer);
		},
		async getSelectedList() {
			try {
				let selectedList = [];
				const reactDom = document.querySelector(`.swangpan-file-list__root[data-ui="file-list"]`);
				const reactObj = base.findReact(reactDom);
				const props = reactObj.pendingProps;
				if (props) {
					console.log(props);
					const fileList = props.model.items;
					selectedList = fileList.filter(v => v.selected).map(v => v.record);
				}
				return selectedList;
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[光鸭云盘] 获取已勾选文件列表失败");
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/$/.test(path)) return "home";
			if (/^\/(s|share)\//.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
			this.addPageListener();
		},
	};
