	/**
	 * UC网盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $uc = {
		addPageListener() {
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) {
					return message.error("提示：<br/>请勾选要保存到网盘的文件哦~");
				}
				message.info("提示：<br/>因网盘限制，请保存到自己网盘后再去下载哦~");
				await base.sleep(500);
				document.querySelector(".file-info_r").click();
			});
		},
		greenerPage() {
			base.waitForKeyElements(`[class*="VideoDetail--content-footer"]`, (tag) => {
				tag.children().each((_, element) => {
					const $child = $(element);
					if ($child.text().includes("手机客户端")) $child.hide();
				});
			}, true);
			base.waitForKeyElements(`[class*="PCLandingBanner--ad-block"]`, (tag) => {
				tag.hide();
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$uc !== true) return;
			base.adaptiveThemeOverride([
				["#12161a", temp.color],
				["#e6f1ff", `${temp.color}20`],
				["#f0faff", `${temp.color}20`],
				["#7da3ff", `${temp.color}D0`],
				["#ddd", `${temp.color}D0`],
				["17,17,17,.9", base.hexToRgba(`${temp.color}D0`)],
				["40,40,255,.04", base.hexToRgba(`${temp.color}20`)],
				["#f7f7ff", "transparent"],
				["238,247,255,0", base.hexToRgba(`${temp.color}00`)],
			]);
			base.addStyle(`${mount}-uc`, "style", `.file-list .hover-oper .hover-transparent-bg{background:transparent!important}`);
		},
		svg: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjIiIGhlaWdodD0iMjIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMiI+PHBhdGggc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBkPSJNOSAxMmwyIDIgMi0yeiIvPjxwYXRoIGQ9Ik0xNCA4aDEuNTUzYy44NSAwIDEuMTYuMDkzIDEuNDcuMjY3LjMxMS4xNzQuNTU2LjQzLjcyMi43NTYuMTY2LjMyNi4yNTUuNjUuMjU1IDEuNTR2NC44NzNjMCAuODkyLS4wODkgMS4yMTUtLjI1NSAxLjU0LS4xNjYuMzI3LS40MS41ODMtLjcyMi43NTctLjMxLjE3NC0uNjIuMjY3LTEuNDcuMjY3SDYuNDQ3Yy0uODUgMC0xLjE2LS4wOTMtMS40Ny0uMjY3YTEuNzc4IDEuNzc4IDAgMDEtLjcyMi0uNzU2Yy0uMTY2LS4zMjYtLjI1NS0uNjUtLjI1NS0xLjU0di00Ljg3M2MwLS44OTIuMDg5LTEuMjE1LjI1NS0xLjU0LjE2Ni0uMzI3LjQxLS41ODMuNzIyLS43NTcuMzEtLjE3NC42Mi0uMjY3IDEuNDctLjI2N0gxMSIvPjxwYXRoIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZD0iTTExIDN2MTAiLz48L2c+PC9zdmc+",
		addButton() {
			base.waitForKeyElements(config.$uc.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="ant-dropdown-trigger pl-button">
					<button class="uc-button ant-btn btn-file ant-btn-primary">
						<img class="uc-btn-icon" src="${temp.main.svg}"><span>下载助手</span>
					</button>
					<ul class="pl-dropdown-menu" style="top:39px;">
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
				</div>`);
				$button.css({ "margin-right": "10px", "display": "inline-block" });
				element.prepend($button);
			});
			base.waitForKeyElements(config.$uc.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<div class="ant-dropdown-trigger pl-button">
					<button class="uc-button ant-btn btn-file ant-btn-primary" style="height:40px;">
						<img class="uc-btn-icon" src="${temp.main.svg}"><span>下载助手</span>
					</button>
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
				</div>`);
				$button.css({ "margin-left": "10px", "display": "inline-block" });
				element.append($button);
			});
		},
		addInitButton() {
			const $button = $(`<div class="ant-dropdown-trigger pl-button-init"><button class="uc-button ant-btn btn-file ant-btn-primary" style="height:40px;"><img class="uc-btn-icon" src="${temp.main.svg}"><span>点我点亮</span></button></div>`);
			$button.click(base.showInitDialog);
			base.waitForKeyElements(config.$uc.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				$button.css({ "margin-right": "10px", "display": "inline-block" });
				element.prepend($button);
			});
			base.waitForKeyElements(config.$uc.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				$button.css({ "margin-left": "10px", "display": "inline-block" });
				element.append($button);
			});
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
					// 发起请求获取地址
					const res = await base.post(config.$uc.api.getLink, { "fids": fids }, { "Content-Type": "application/json", "Cookie": String(document.cookie), "User-Agent": config.$uc.api.ua.main, "Sec-Ch-Ua": config.$uc.api.ua.secCh });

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
					headers: { "Cookie": String(document.cookie), "User-Agent": config.$uc.api.ua.main, "Sec-Ch-Ua": config.$uc.api.ua.secCh },
					convert: {},
					dom: {
						tooltip: config.$uc.dom,
						download: {
							error: (error) => {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
								if (error?.responseText?.includes?.("require login")) return ` 服务器说：需要登录才能下载~`;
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

				const data = [];
				const batchSize = 15;
				let proc = 0;
				selects = selects.filter(item => item.file === true)
				for (let i = 0; i < selects.length; i += batchSize) {
					// 获取当前批次文件
					const batch = selects.slice(i, i + batchSize);
					const fids = batch.map(item => item.fid);
					const fids_token = batch.map(item => item.share_fid_token);
					// 发起请求获取地址
					const res = await base.post(config.$uc.api.getLink, { "fids": fids, "fids_token": fids_token, pwd_id, "stoken": batch[0].stoken }, { "Content-Type": "application/json", "Cookie": String(document.cookie), "User-Agent": config.$uc.api.ua.main, "Sec-Ch-Ua": config.$uc.api.ua.secCh });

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
					if (res.data) {
						data.push(...res.data);
					}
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
					headers: { "Cookie": String(document.cookie), "User-Agent": config.$uc.api.ua.main, "Sec-Ch-Ua": config.$uc.api.ua.secCh },
					convert: {},
					dom: {
						tooltip: config.$uc.dom,
						download: {
							error: (error) => {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
								if (error?.responseText?.includes?.("require login")) return ` 服务器说：需要登录才能下载~`;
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
				throw new Error(e?.message || base.toString(e) || "[UC 网盘] 获取已勾选文件列表失败");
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
