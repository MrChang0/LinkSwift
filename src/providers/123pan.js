	/**
	 * 123云盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $123pan = {
		greenerPage() {
			// 旧版 分享 登录按钮
			base.waitForKeyElements(".cent > .cent-not-login > .ant-btn", (tag) => {
				if (tag.hasClass("reg") || tag.hasClass("log")) return;
				tag.addClass("reg");
				tag.removeClass("loginRight");
				tag.find("span").text("注册");
				if (tag.next().hasClass("log")) return;
				const button = $(`<button class="ant-btn ant-btn-default ant-btn-two-chinese-chars log loginRight" style="width:auto!important;height:auto!important;margin-left:10px!important"><span>登录</span></button>`);
				button.on("click", () => {
					const login = new URL(`https://user.123pan.cn/centerlogin`);
					login.searchParams.set("redirect_url", location.href);
					location.href = login;
				});
				tag.after(button);
			});
			// 旧版 分享 按钮去除文本
			base.waitForKeyElements(`.rightInfo .register:not(.pl-button, .pl-button-init),
				.homeClass > div > .ant-dropdown-trigger:not(.pl-button, .pl-button-init),
				.homeClass > div > .sysbut`, (tag) => {
				let hasTextNode = false;
				tag.contents().each((_, element) => {
					if (element.nodeType === 3 && $.trim(element.textContent)) {
						hasTextNode = true;
						return;
					}
				});
				if (!hasTextNode) return;
				tag.css({ "width": "38px" });
				tag.contents().each((_, element) => {
					if (element.nodeType === 3) $(element).remove();
				});
				tag.find("svg").css({ "margin-right": "0" });
			});
			// 新版 分享 登录按钮
			base.waitForKeyElements(".share-header_center > .share-header_center-not-login > .loginRight", (tag) => {
				if (tag.hasClass("reg") || tag.hasClass("log")) return;
				tag.addClass("reg").text("注册");
				if (tag.next().hasClass("log")) return;
				const button = $(`<button class="hbutton hbutton-primary hbutton-middle loginRight log" style="margin-left:10px!important"><span>登录</span></button>`);
				// 加个跳转到原页面也不难吧？
				button.on("click", () => {
					const login = new URL(`https://user.123pan.cn/centerlogin`);
					login.searchParams.set("redirect_url", location.href);
					location.href = login;
				});
				tag.after(button);
				try {
					const container = tag.closest(".share-header_center-not-login");
					if (container.length && !container.data("logObserverAttached")) {
						container.data("logObserverAttached", true);
						const observer = new MutationObserver((mutations) => {
							for (const m of mutations) {
								if (!m.removedNodes) continue;
								for (const n of m.removedNodes) {
									if (!(n instanceof HTMLElement)) continue;
									// 如果被移除的节点是注册按钮或其包含注册按钮的容器，则清理登录按钮
									if (n.classList && (n.classList.contains("reg") || n.querySelector && n.querySelector(".reg"))) {
										try { container.find(".log").remove(); } catch { }
									}
								}
							}
						});
						observer.observe(container[0], { childList: true, subtree: true });
						container.data("logObserver", observer);
					}
				} catch { }
			});
			// 新版 分享 超限登录
			base.waitForKeyElements(".login-footer-240828", (tag) => {
				if (tag.find(".replaced").length) return;
				tag.children().each((_, element) => {
					const $child = $(element);
					if ($child.hasClass("pointer-text")) {
						const button = $(`<button class="hbutton hbutton-primary hbutton-middle replaced"><span>${$child.text()}</span></button>`);
						button.on("click", () => {
							if ($child.text().includes("登录")) {
								const login = new URL(`https://user.123pan.cn/centerlogin`);
								login.searchParams.set("redirect_url", location.href);
								location.href = login;
							} else {
								return $child.click();
							}
						});
						$child.after(button);
						$child.hide();
					}
				});
			}, true);
			// 旧版 主页 播放器会员广告
			base.waitForKeyElements(".new-menu-item-image, .special-menu-item-container-migration--label, .sider-member-btn, .video-new-user-tips", (tag) => {
				if (tag.is(":hidden")) return;
				tag.hide();
			}, true);
			// 新版 主页 顶栏会员中心按钮广告
			base.waitForKeyElements(`[class^="frontendLayoutHeaderRight"] > a[class^="memberButtonLink"]`, (tag) => {
				const next = tag.next("a[class*='ButtonInviteNew']");
				if (tag.is(":hidden") || !next.length) return;
				tag.hide();
				const button = next.clone();
				button.find("img").hide();
				button.attr("href", tag.attr("href"));
				button.text("会员中心");
				button.on("click", () => { tag.click() });
				tag.after(button);
			}, true);
			// 新版 主页 顶栏会员中心按钮广告
			base.waitForKeyElements(`[class^="frontendLayoutHeaderRight"] > a[class*="ButtonInviteNew"]`, (tag) => {
				if (tag.find(`[class*="ButtonInviteNew-image"]`).is(":hidden")) return;
				tag.find(`[class*="ButtonInviteNew-image"]`).hide();
			}, true);
			// 新版 主页/分享 顶部会员广告
			base.waitForKeyElements(`.mfy-main-layout__head > [class*="carousel"]:has([class^="vipBanner"]), .mfy-main-layout__head > .ant-carousel:has(.VipBanner), .app-wrap>div[style*="100%"]:has(img[src*="banner"])`, (tag) => {
				tag.hide();
			}, true);
			// 新版 主页 弹窗会员广告
			base.waitForKeyElements(`[class^="splashScreenModal"]:has([class*="splashScreenModal__image"][style*="ad"]), .splash-screen-modal:has([class*="image"][style*="ad"])`, (tag) => {
				tag.hide();
				tag.find(`button[class*="close"]`).click();
			}, true);

			// 分享 手机二维码
			base.waitForKeyElements(`.rightInfo > [class*="mfy_h-popover-module__root"]:has(.qrcode_btn)`, (tag) => {
				tag.hide();
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$123pan !== true) return;
			base.adaptiveThemeOverride([
				["#597dfc", temp.color],
				["#5a7cfc", temp.color],
				["#2A82E4", temp.color],
				["#51a1f0", temp.color],
				["#597DFC", temp.color],
				["#40a9ff", temp.color],
				["#3c80ff", temp.color],
				["#3C80FF", temp.color],
				["#1677ff", temp.color],
				["#1890ff", temp.color],
				["#0958d9", temp.color],
				["#F0F8FF", `${temp.color}10`],
				["#f0f9ff", `${temp.color}20`],
				["#F2F5FF", `${temp.color}20`],
				["#C5E1FF", `${temp.color}20`],
				["#2961D9", `${temp.color}20`],
				["#b8d8ff", `${temp.color}20`],
				["#325cf0", `${temp.color}D0`],
				["#66A1FF", `${temp.color}D0`],
				["#69b1ff", `${temp.color}D0`],
				["60, 128, 255", base.hexToRgba(temp.color)],
				["42, 130, 228", base.hexToRgba(temp.color)],
				["89, 125, 252", base.hexToRgba(temp.color)],
			]);
		},
		getToken() {
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取令牌~</div>`);
			const token = base.getStorage("authorToken");
			return token;
		},
		getUUID() {
			$doc.find(".loading-popup .loading-title").html(`用户标识获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取用户标识~</div>`);
			const uuid = base.getStorage("LoginUuid");
			return uuid;
		},
		async getLink() {
			let selects = this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => item.Type !== 0)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			if (temp.page === "home") {
				const token = this.getToken();
				const uuid = this.getUUID();
				const batchSize = 15;
				let proc = 0;
				selects = selects.filter(item => item.Type === 0);
				for (let i = 0; i < selects.length; i += batchSize) {
					const batch = selects.slice(i, i + batchSize);
					const queue = [];
					$doc.find(".loading-popup .loading-title").html(`地址获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
					batch.forEach((item, localIndex) => {
						const globalIndex = i + localIndex;
						queue.push(this.getFileUrl(item, globalIndex, token, uuid, undefined)
							.then(val => {
								proc++;
								$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
								return val;
							}));
					});
					const res = await Promise.all(queue).catch(e => {
						if (e instanceof Error) throw e;
						throw new Error(e?.message || base.toString(e) || "[123云盘] 获取文件下载地址失败");
					});
					res.forEach(val => {
						selects[val.index].DownloadUrl = val.downloadUrl;
					});
					await base.sleep(1000);
				}
				temp.files = [selects, {
					get: {
						dir: v => v.Type !== 0,
						name: v => v.FileName,
						size: v => v.Size,
						link: v => v.DownloadUrl || v.DownloadURL,
					},
					headers: {},
					convert: {},
					dom: {
						tooltip: config.$123pan.dom,
						download: {
							error(error) {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
								if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
								if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
							}
						}
					}
				}];
				base.showMainDialog(config.base.dom.method[temp.mode].title, download.generateDOM(), config.base.dom.method[temp.mode].footer);
			} else if (temp.page === "share") {
				const token = this.getToken();
				const uuid = this.getUUID();
				const batchSize = 15;
				let proc = 0;
				selects = selects.filter(item => item.Type === 0);
				const pathSplit = location.pathname.split("/").filter(Boolean);
				const ShareKey = pathSplit[1];
				for (let i = 0; i < selects.length; i += batchSize) {
					const batch = selects.slice(i, i + batchSize);
					const queue = [];
					$doc.find(".loading-popup .loading-title").html(`地址获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
					batch.forEach((item, localIndex) => {
						const globalIndex = i + localIndex;
						queue.push(this.getFileUrl(item, globalIndex, token, uuid, ShareKey)
							.then(val => {
								proc++;
								$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
								return val;
							}));
					});
					const res = await Promise.all(queue).catch(e => {
						if (e instanceof Error) throw e;
						throw new Error(e?.message || base.toString(e) || "[123云盘] 获取文件下载地址失败");
					});
					res.forEach(val => {
						selects[val.index].DownloadUrl = val.downloadUrl;
					});
					await base.sleep(1000);
				}
				temp.files = [selects, {
					get: {
						dir: v => v.Type !== 0,
						name: v => v.FileName,
						size: v => v.Size,
						link: v => v.DownloadUrl || v.DownloadURL,
					},
					headers: {},
					convert: {},
					dom: {
						tooltip: config.$123pan.dom,
						download: {
							error(error) {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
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
		async getFileUrl(item, index, token, uuid, ShareKey) {
			let res;
			if (ShareKey) {
				res = await base.post(config.$123pan.api.getShareLink,
					{ "ShareKey": ShareKey, "FileID": item.FileId, "S3keyFlag": item.S3KeyFlag, "Size": item.Size, "Etag": item.Etag },
					{ "Accept": "application/json, text/plain, */*", "Content-Type": "application/json; charset=UTF-8", "Authorization": `Bearer ${token}`, "User-Agent": config.$123pan.api.ua.main, "Sec-Ch-Ua": config.$123pan.api.ua.secCh, "Platform": "web", "Platform_os": config.$123pan.api.ua.os, "App-Version": config.$123pan.api.ua.version, "LoginUuid": uuid || "", "Devicename": "", "Mac-Addr": "" }
				);
			} else {
				res = await base.post(config.$123pan.api.getLink,
					{ "driveId": 0, "etag": item.Etag, "fileId": item.FileId, "s3keyFlag": item.S3KeyFlag, "type": item.Type, "fileName": item.FileName, "size": item.Size },
					{ "Accept": "application/json, text/plain, */*", "Content-Type": "application/json; charset=UTF-8", "Authorization": `Bearer ${token}`, "User-Agent": config.$123pan.api.ua.main, "Sec-Ch-Ua": config.$123pan.api.ua.secCh, "Platform": "web", "Platform_os": config.$123pan.api.ua.os, "App-Version": config.$123pan.api.ua.version, "LoginUuid": uuid || "", "Devicename": "", "Mac-Addr": "" }
				);
			}
			if (res.data?.dispatchList?.length > 0 && res.data?.downloadPath) {
				// 拼接线路前缀与下载路径（默认取第一条线路）
				const prefix = res.data.dispatchList[0].prefix || "";
				let url = `${prefix}${res.data.downloadPath}`;

				// 如果地址中存在需要解码的参数，保留解码逻辑
				try {
					const surl = new URL(url).searchParams.get("params");
					if (surl) url = base.decodeBase(surl);
				} catch { }

				// 如果想要得到最终跳转后的地址
				// url = await base.getFinalUrl(url);

				return { index, downloadUrl: url };
			} else if (res.code) {
				if (res.code == 5112) throw new Error("提示：<br/>请先登录网盘后再获取地址呢~");
				if (res.code == 5113) return { index, downloadUrl: "获取下载地址失败，服务器说：本月免费流量不足，请开通网盘会员~" };
			} else {
				return { index, downloadUrl: `获取下载地址失败，${res.message ? "服务器说：" + res.message + "。" : "刷新后再试试吧~"}` };
			}
		},
		getSelectedList() {
			try {
				const selectedList = [];
				const reactDom = $(`.ant-table-wrapper, .tiled-list, .file-list, .single-file-sharing-container-content, .custom-table-wrapper, [class^="mfy_h-table-module__shell__"]`)[0];
				const reactObj = base.findReact(reactDom);
				const props = reactObj.pendingProps;
				if (props) {
					const fileList = props?.dataSource || props?.loadedFileList || props?.files || [];
					const selectedKey = props?.rowSelection?.selectedRowKeys || [];
					fileList.forEach(val => {
						if (val?.checked === true) {
							selectedList.push(val);
						} else if (selectedKey.includes(val.FileId)) {
							selectedList.push(val);
						}
					});
					if (props?.file?.S3KeyFlag) selectedList.push(props.file);
				}
				return selectedList;
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[123 云盘] 获取已勾选文件列表失败");
			}
		},
		addButton() {
			base.waitForKeyElements(config.$123pan.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<button class="mfy-button upload-button pl-button color-button" style="user-select: text !important;">
					<svg class="icon home-operator-icon-upload" aria-hidden="true"><use xlink:href="#general_download_16_1"></use></svg>
					<span>下载助手</span>
					<ul class="pl-dropdown-menu" style="top:23px">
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
				$button.addClass([...document.querySelector(`.mfy-button.upload-button[class^="mfy_h-button-module"]`)?.classList || []].filter(cls => /^mfy_h-button-module__[A-Za-z0-9_-]+$/.test(cls)).join(' '));
				$button.find("svg").addClass([...document.querySelector(`[class^="icon"]`)?.classList || []].filter(cls => /^icon_[A-Za-z0-9]+$/.test(cls)).join(' '));
				element.prepend($button);
			});
			base.waitForKeyElements(config.$123pan.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="pl-button color-button" style="user-select: text !important;">
					<svg class="icon" aria-hidden="true" style="color: rgb(255, 255, 255);"><use xlink:href="#general_download_16_1"></use></svg>
					<span>下载助手</span>
					<ul class="pl-dropdown-menu" style="top:19px">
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
				$button.addClass([...document.querySelector(`button[class*="mfy_h-button-module__primary"]`)?.classList || []].filter(cls => /^mfy_h-button-module__[A-Za-z0-9_-]+$/.test(cls)).join(' '));
				$(".single-file-sharing-container-content").css({ "width": "415px" });
				element.append($button);
			});
		},
		addInitButton() {
			base.waitForKeyElements(config.$123pan.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<button class="mfy-button upload-button pl-button-init color-button" style="user-select: text !important;">
					<svg class="icon home-operator-icon-upload" aria-hidden="true"><use xlink:href="#general_download_16_1"></use></svg>
					<span>点我点亮</span>
				</button>`);
				$button.addClass([...document.querySelector(`.mfy-button.upload-button[class^="mfy_h-button-module"]`)?.classList || []].filter(cls => /^mfy_h-button-module__[A-Za-z0-9_-]+$/.test(cls)).join(' '));
				$button.find("svg").addClass([...document.querySelector(`[class^="icon"]`)?.classList || []].filter(cls => /^icon_[A-Za-z0-9]+$/.test(cls)).join(' '));
				$button.click(base.showInitDialog);
				element.prepend($button);
			});
			base.waitForKeyElements(config.$123pan.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="pl-button-init color-button" style="user-select: text !important;">
					<svg class="icon" aria-hidden="true" style="color: rgb(255, 255, 255);"><use xlink:href="#general_download_16_1"></use></svg>
					<span>点我点亮</span>
				</button>`);
				$button.addClass([...document.querySelector(`button[class*="mfy_h-button-module__primary"]`)?.classList || []].filter(cls => /^mfy_h-button-module__[A-Za-z0-9_-]+$/.test(cls)).join(' '));
				$button.click(base.showInitDialog);
				element.append($button);
			});
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/$/.test(path)) return "home";
			if (/^\/(s|123pan)\//.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
		},
	};
