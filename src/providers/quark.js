	/**
	 * 夸克网盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $quark = {
		addPageListener() {
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) {
					return message.error("提示：<br/>请勾选要保存到网盘的文件哦~");
				}
				message.info("提示：<br/>因网盘限制，请保存到自己网盘后再去下载哦~");
				await base.sleep(500);
				document.querySelector(".share-path").click();
				base.waitForKeyElements(".btn-file.btn-file-primary.confirm-btn", (element) => {
					element.one("click", async () => {
						await base.sleep(1000);
						document.querySelector(".share-save").click();
					});
					return true;
				}, true)
			});
		},
		greenerPage() {
			base.waitForKeyElements(`[class*="Activity--video-toolbar-activity"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`span[class*="SectionHeaderController--icon-download"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`div[class*="SectionHeaderController--download-popover"]`, (tag) => {
				tag.find(".ant-popover-arrow").css({ "left": "75%" });
			}, true);
			base.waitForKeyElements(`div[class*="DetailLayout--client-download"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".next-box.share-right-side-content", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`[class*="DetailLayout--container"] .feature-screen`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".ant-modal-content .ant-modal-body .right-wrap", (tag) => {
				if (tag.find(".hint").text().includes("客户端")) tag.fadeOut();
			}, true);
			base.waitForKeyElements(".pc-member-entrance span.button-text", (tag) => {
				tag.text("会员中心");
				const observer = new MutationObserver(mutations => {
					mutations.forEach(() => {
						if (tag.text() === "会员中心") return;
						tag.text("会员中心");
					});
				});
				const config = { subtree: true, characterData: true, childList: true };
				observer.observe(tag[0], config);
			}, true);
			base.waitForKeyElements(".pc-member-entrance .tips", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".modal .modal-content .halo-animated-background .halo-content .pay-modal .close", (tag) => {
				tag[0].click();
			}, true);
			base.waitForKeyElements(".modal .modal-content .halo-animated-background .halo-content .red-envelope .close", (tag) => {
				tag[0].click();
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$quark !== true) return;
			base.adaptiveThemeOverride([
				["#0d53ff", temp.color],
				["#e6f1ff", `${temp.color}20`],
				["#f0faff", `${temp.color}20`],
				["#7da3ff", `${temp.color}D0`],
				["#ddd", `${temp.color}D0`],
				["17,17,17,.9", base.hexToRgba(`${temp.color}D0`)],
				["40,40,255,.04", base.hexToRgba(`${temp.color}20`)],
				["#f7f7ff", "transparent"],
				["238,247,255,0", base.hexToRgba(`${temp.color}00`)],
			]);
			base.addStyle(`${mount}-quark`, "style", `.file-list .hover-oper .hover-transparent-bg{background:transparent!important} .ant-checkbox-wrapper .ant-checkbox-checked .ant-checkbox-inner,.ant-checkbox-wrapper .ant-checkbox-indeterminate .ant-checkbox-inner:after{background-color:${temp.color}!important}`);
		},
		svg: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTUgNHYxSDIuNWEuNS41IDAgMCAwLS41LjV2OGEuNS41IDAgMCAwIC41LjVoMTFhLjUuNSAwIDAgMCAuNS0uNXYtOGEuNS41IDAgMCAwLS41LS41SDExVjRoMi41QTEuNSAxLjUgMCAwIDEgMTUgNS41djhhMS41IDEuNSAwIDAgMS0xLjUgMS41aC0xMUExLjUgMS41IDAgMCAxIDEgMTMuNXYtOEExLjUgMS41IDAgMCAxIDIuNSA0em0zLjUtM3Y2LjVoMWwuMDg1LjAwN0EuNS41IDAgMCAxIDkuOSA4LjNsLTEuNDkyIDEuOTktLjAwOC4wMTRhLjUuNSAwIDAgMS0uOC0uMDA0bC0xLjUtMi0uMDQ2LS4wNzNBLjUuNSAwIDAgMSA2LjUgNy41aDFWMXoiLz48L3N2Zz4=",
		addButton() {
			base.waitForKeyElements(config.$quark.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="ant-dropdown-trigger pl-button" style="display: inline-block;">
					<div class="ant-upload ant-upload-select ant-upload-select-text">
						<ul class="pl-dropdown-menu" style="top:35px">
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
						<button class="ant-btn ant-btn-primary quark-button">
							<img class="btn-icon" src="${temp.main.svg}">
							<span>下载助手</span>
						</button>
					</div>
				</div>`);
				$button.css({ "margin-right": "16px" });
				element.prepend($button);
			});
			base.waitForKeyElements(config.$quark.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="ant-btn btn-file ant-btn-primary pl-button quark-button">
					<img class="btn-icon" src="${temp.main.svg}"><span>下载助手</span>
					<ul class="pl-dropdown-menu reverse" style="bottom:22px;left:0">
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
				$button.css({ "height": "36px", "margin-left": "16px", "border-radius": "6px", "display": "inline-block" });
				element.append($button);
			});
		},
		addInitButton() {
			base.waitForKeyElements(config.$quark.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<button class="ant-btn ant-btn-primary quark-button pl-button-init"><img class="btn-icon" src="${temp.main.svg}"><span>点我点亮</span></button>`);
				$button.css({ "margin-right": "16px", "display": "inline-block" });
				$button.click(base.showInitDialog);
				element.prepend($button);
			});
			base.waitForKeyElements(config.$quark.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="ant-btn btn-file ant-btn-primary pl-button-init quark-button"><img class="btn-icon" src="${temp.main.svg}"><span>点我点亮</span></button>`);
				$button.css({ "height": "36px", "margin-left": "16px", "border-radius": "6px", "display": "inline-block" });
				$button.click(base.showInitDialog);
				element.append($button);
			});
		},
		async getSocialToken() {
			const now = Date.now();
			// 检查缓存的令牌
			const cachedToken = base.getValue("quark_social_token");
			if (cachedToken && cachedToken.token && cachedToken.expired_timestamp) {
				// 如果令牌未过期（预留60秒缓冲时间），直接返回缓存的令牌
				if (cachedToken.expired_timestamp > now + 60000) {
					return cachedToken.token;
				}
			}
			const time = Math.floor(now / 1e3);
			const res = await base.post(config.$quark.api.getSocialToken, { "conversation_id": "300000" + time, "conversation_type": 3, "msg_id": time + "000" }, { "Content-Type": "application/json", "Cookie": String(document.cookie), "User-Agent": config.$quark.api.ua.main });
			if (!res || res.code !== 0 || !res.data?.token) {
				if (res.code == 31001) throw new Error("提示：<br/>请先登录网盘~<br/>代码：" + res.code);
				if (res.code || res.message) {
					throw new Error(`提示：<br/>获取令牌失败了~<br/>${res.code ? res.code : ""} ${res.message ? res.message : ""}`);
				} else {
					throw new Error("提示：<br/>获取令牌失败，刷新网页后再试试吧~");
				}
			}
			// 缓存令牌数据
			base.setValue("quark_social_token", res.data);
			return res?.data?.token || "";
		},
		async getLink() {
			let selects = this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => !item.file)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			if (temp.page === "home") {
				const data = [];
				const batchSize = 15;
				let proc = 0;
				selects = selects.filter(item => item.file === true)
				for (let i = 0; i < selects.length; i += batchSize) {
					// 获取当前批次文件
					const batch = selects.slice(i, i + batchSize);
					const fids = batch.map(item => item.fid);
					const token = await this.getSocialToken();
					// 发起请求获取地址
					const res = await base.post(config.$quark.api.getLink, { "fids": fids, "speedup_session": "", "token": token }, { "Content-Type": "application/json", "Cookie": String(document.cookie), "User-Agent": config.$quark.api.ua.main });

					if (!res || res.code !== 0 || !res.data) {
						if (res.code == 31001) throw new Error("提示：<br/>请先登录网盘~<br/>代码：" + res.code);
						if (res.code == 23018) {
							const fid = res.message?.match(/\[([a-f0-9]{32})\]/)?.[1];
							const item = batch.find(item => item.fid === fid);
							throw new Error(`提示：<br/>超出游客可获取大小限制<br/>请登录后获取哦~${item?.file_name ? `<br/>文件：${item.file_name}` : ""}`);
						}
						base.delValue("quark_social_token");
						if (res.code || res.message) {
							throw new Error(`提示：<br/>获取地址失败了~<br/>${res.code ? res.code : ""} ${res.message ? res.message : ""}`);
						} else {
							throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
						}
					}

					// 合并响应数据
					if (res.data) data.push(...res.data);
					// 更新处理进度
					proc += batch.length;
					// 更新UI显示
					$doc.find(".loading-popup .loading-title").html(`地址获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
					// 请求间隔节流
					await base.sleep(1000);
				}
				temp.files = [data, {
					get: {
						dir: v => v.file === false,
						name: v => v.file_name,
						size: v => v.size,
						link: v => v.download_url,
					},
					headers: { "User-Agent": config.$quark.api.ua.main, "Cookie": String(document.cookie) },
					convert: {},
					dom: {
						tooltip: config.$quark.dom,
						download: {
							error: (error) => {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
								if (error?.status == 412) return ` 服务器说：需要登录才能下载~`;
								if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
								if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
							}
						}
					}
				}];
				base.showMainDialog(config.base.dom.method[temp.mode].title, download.generateDOM(), config.base.dom.method[temp.mode].footer);
			} else if (temp.page === "share") {
				const pwd_id = unsafeWindow.factStat?.ut?.baseParams?.pwd_id || // fast
					unsafeWindow.factStat?.wa?.customStatParams?.pwd_id || // drive
					location.pathname.match(/^\/(?:s|share)\/([a-zA-Z0-9]+)/)?.[1]; // 兜底
				if (!pwd_id) throw new Error("错误：<br/>无法提取分享 ID~");

				temp.pugs = temp.pugs || base.standCookies(document.cookie, "cookie")?.__pugs || "";
				const cookie = `__pugs=${temp.pugs}`;

				const data = [];
				const batchSize = 15;
				let proc = 0;
				selects = selects.filter(item => item.file === true)
				for (let i = 0; i < selects.length; i += batchSize) {
					// 获取当前批次文件
					const batch = selects.slice(i, i + batchSize);
					const fids = batch.map(item => item.fid);
					const fids_token = batch.map(item => item.share_fid_token);
					const token = await this.getSocialToken().catch(() => "");
					// 发起请求获取地址
					let res = await base.post(config.$quark.api.getLink, { "fids": fids, "fids_token": fids_token, pwd_id, "stoken": batch[0].stoken, "speedup_session": "", "token": token }, { "Content-Type": "application/json", "Cookie": cookie, "User-Agent": config.$quark.api.ua.main }, "json", true, true);
					if (!temp.pugs && res?.responseHeaders?.["Set-Cookie"]?.__pugs) temp.pugs = res?.responseHeaders?.["Set-Cookie"]?.__pugs;
					res = res.responseDecode ?? res.response ?? res.responseText;
					if (!res || res.code !== 0 || !res.data) {
						if (res.code == 31001) throw new Error("提示：<br/>请先登录网盘~<br/>代码：" + res.code);
						if (res.code == 23018) {
							const fid = res.message?.match(/\[([a-f0-9]{32})\]/)?.[1];
							const item = batch.find(item => item.fid === fid);
							throw new Error(`提示：<br/>超出游客可获取大小限制<br/>请登录后获取哦~${item?.file_name ? `<br/>文件：${item.file_name}` : ""}`);
						}

						if (res.code || res.message) {
							throw new Error(`提示：<br/>获取地址失败了~<br/>${res.code ? res.code : ""} ${res.message ? res.message : ""}`);
						} else {
							throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
						}
					}

					// 合并响应数据
					if (res.data) data.push(...res.data);
					// 更新处理进度
					proc += batch.length;
					// 更新UI显示
					$doc.find(".loading-popup .loading-title").html(`地址获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
					// 请求间隔节流
					await base.sleep(1000);
				}
				temp.files = [data, {
					get: {
						dir: v => v.file === false,
						name: v => v.file_name,
						size: v => v.size,
						link: v => v.download_url,
					},
					headers: {
						"User-Agent": config.$quark.api.ua.main,
						"Cookie": temp.pugs ? cookie : String(document.cookie)
					},
					convert: {},
					dom: {
						tooltip: config.$quark.dom,
						download: {
							error: (error) => {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
								if (error?.status == 412) return ` 服务器说：需要登录才能下载~`;
								if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
								if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
							}
						}
					}
				}];
				base.showMainDialog(config.base.dom.method[temp.mode].title, download.generateDOM(), config.base.dom.method[temp.mode].footer);
			} else {
				throw new Error("提示：<br/>页面错误~");
			}
		},
		getSelectedList() {
			try {
				const selectedList = [];
				const reactDom = document.getElementsByClassName("file-list")[0];
				const reactObj = base.findReact(reactDom);
				const props = reactObj.props;
				if (props) {
					const stoken = props.stoken || "";
					const fileList = props.list || [];
					const selectedKeys = props.selectedRowKeys || [];
					fileList.forEach(val => {
						if (selectedKeys.includes(val.fid)) selectedList.push({ ...val, stoken });
					});
				}
				return selectedList;
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[夸克网盘] 获取已勾选文件列表失败");
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/(list)/.test(path)) return "home";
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
