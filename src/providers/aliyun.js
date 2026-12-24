	/**
	 * 阿里云盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $aliyun = {
		addPageListener() {
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const reactDomGrid = document.querySelector(config.$aliyun.mount.grid);
				if (reactDomGrid) {
					const dialog = await Swal.fire({
						...temp.swalDefault,
						title: "提示",
						html: `<div style="display:flex;align-items:center;justify-content:center;">请先切换到&nbsp;&nbsp;<svg class="icon" class="icon--D3kMk " viewBox="0 0 1024 1024" width="20" height="20" fill="currentColor"><use xlink:href="#PDSDrag"></use></svg>&nbsp;<b>列表视图</b>&nbsp;&nbsp;后再获取下载地址哦</div>`,
						icon: "info",
						showCloseButton: true,
						showDenyButton: true,
						confirmButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"/></svg> 切换`,
						denyButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg> 不要`,
					});
					if (dialog.isConfirmed) {
						document.querySelector(config.$aliyun.mount.switch).click();
						return message.success("提示：<br/>切换为列表视图成功<br/>请再获取一次下载地址吧~");
					}
					return false;
				}
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) {
					throw new Error("提示：<br/>请勾选要保存到网盘的文件哦~");
				}
				message.info("提示：<br/>因网盘限制，请保存到自己网盘后再去下载哦~");
				await base.sleep(500);
				document.querySelector(`[class*="btn-save--"]`).click();
			});
		},
		greenerPage() {
			base.waitForKeyElements(`[class*="share-list-banner"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`[class*="to-app"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`[class*="btn-mobile-save"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`[class*="SplashScreenImg--close"]`, (tag) => {
				tag[0].click();
			}, true);
			base.waitForKeyElements(`[class*="container"]`, (tag) => {
				tag.find(`[class^="icon-close"]`).click();
			}, true);
			base.waitForKeyElements(`[class*="popup_main_close"]`, (tag) => {
				tag[0].click();
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$aliyun !== true) return;
			base.adaptiveThemeOverride([
				["#3763ff", temp.color],
				["#8664ff", `${temp.color}D0`],
				["99, 125, 255", base.hexToRgba(temp.color)],
				["132, 133, 141", base.hexToRgba(temp.color)],
				["112, 136, 255", base.hexToRgba(temp.color)],
				["97, 122, 250", base.hexToRgba(temp.color)],
				["68, 109, 255", base.hexToRgba(temp.color)],
				["82, 110, 250", base.hexToRgba(`${temp.color}20`)],
				["122, 144, 255", base.hexToRgba(`${temp.color}D0`)],
				["138, 157, 255", base.hexToRgba(`${temp.color}D0`)],
			]);
		},
		svg: `<svg class="ali-btn-icon" style="margin-right:3px;" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path d="M853.333 938.667H170.667a85.333 85.333 0 0 1-85.334-85.334v-384A85.333 85.333 0 0 1 170.667 384H288a32 32 0 0 1 0 64H170.667a21.333 21.333 0 0 0-21.334 21.333v384a21.333 21.333 0 0 0 21.334 21.334h682.666a21.333 21.333 0 0 0 21.334-21.334v-384A21.333 21.333 0 0 0 853.333 448H736a32 32 0 0 1 0-64h117.333a85.333 85.333 0 0 1 85.334 85.333v384a85.333 85.333 0 0 1-85.334 85.334z" fill="#FFF"></path><path d="M715.03 543.552a32.81 32.81 0 0 0-46.251 0L554.005 657.813v-540.48a32 32 0 0 0-64 0v539.734L375.893 543.488a32.79 32.79 0 0 0-46.229 0 32.427 32.427 0 0 0 0 46.037l169.557 168.811a32.81 32.81 0 0 0 46.251 0l169.557-168.81a32.47 32.47 0 0 0 0-45.974z" fill="#FFF"></path></svg>`,
		addButton() {
			base.waitForKeyElements(config.$aliyun.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="ali-button pl-button">
					<span data-role="icon" data-render-as="svg" class="icon" style="display:flex;align-items:center">${temp.main.svg}下载助手</span>
					<ul class="pl-dropdown-menu" style="top:30px; right:0;">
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
				element.append($button);
			});
			base.waitForKeyElements(config.$aliyun.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<div class="ali-button pl-button">
					<span data-role="icon" data-render-as="svg" class="icon" style="display:flex;align-items:center">${temp.main.svg}下载助手</span>
					<ul class="pl-dropdown-menu" style="top:30px; right:16px;">
						<li class="pl-button-mode pl-button-save"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-drive"/></svg><span>保存后下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</div>`);
				$button.css({ "margin-right": "10px", "height": "36px", "width": "auto", "padding": "1px 30px" });
				element.prepend($button);
			});
		},
		addInitButton() {
			const $button = $(`<div class="ali-button pl-button-init"><span data-role="icon" data-render-as="svg" class="icon" style="display:flex;align-items:center">${temp.main.svg}点我点亮</span></div>`);
			$button.click(base.showInitDialog);
			base.waitForKeyElements(config.$aliyun.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				$button.css({ "width": "auto" });
				element.append($button);
			});
			base.waitForKeyElements(config.$aliyun.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				$button.css({ "margin-right": "10px", "height": "36px", "padding": "1px 30px", "width": "auto" });
				element.prepend($button);
			});
		},
		async getLink() {
			const reactDomGrid = document.querySelector(config.$aliyun.mount.grid);
			if (reactDomGrid) {
				const dialog = await Swal.fire({
					...temp.swalDefault,
					title: "提示",
					html: `<div style="display:flex;align-items:center;justify-content:center;">请先切换到&nbsp;&nbsp;<svg class="icon" class="icon--D3kMk " viewBox="0 0 1024 1024" width="20" height="20" fill="currentColor"><use xlink:href="#PDSDrag"></use></svg>&nbsp;<b>列表视图</b>&nbsp;&nbsp;后再获取下载地址哦</div>`,
					icon: "info",
					showCloseButton: true,
					showDenyButton: true,
					confirmButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"/></svg> 切换`,
					denyButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg> 不要`,
				});
				if (dialog.isConfirmed) {
					document.querySelector(config.$aliyun.mount.switch).click();
					return message.success("提示：<br/>切换为列表视图成功<br/>请再获取一次下载地址吧~");
				}
				return false;
			}

			// 获取选择的文件列表
			let selects = this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => item.type !== "file")) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");

			$doc.find(".loading-popup .loading-title").html(`地址获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);

			if (temp.page === "home") {
				selects = selects.filter(item => item.type === "file");
				const token = base.getStorage("token");
				if (!token || !token.token_type || !token.access_token) {
					return message.error("提示：<br/>请先登录网盘~");
				}
				selects = await this.getFilesUrl(selects, `${token.token_type} ${token.access_token}`).catch(e => {
					if (e instanceof Error) throw e;
					throw new Error(e?.message || base.toString(e) || "[阿里云盘] 获取下载地址失败");
				});
			} else {
				throw new Error("提示：<br/>页面错误~");
			}

			temp.files = [selects, {
				get: {
					dir: v => v.type === "folder",
					name: v => v.name,
					size: v => v.size,
					link: v => (v.downloadUrl || v.url),
				},
				headers: {},
				convert: {},
				dom: {
					tooltip: config.$aliyun.dom,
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
		async getFilesUrl(items, token) {
			if (base.isType(items) !== "array") return [];
			items = items.filter(item => item.type === "file");

			const size = 3;
			let proc = 0;

			const pending = items.filter(item => {
				const idx = temp.glinks.findIndex(c => c.id == item.fileId);
				if (idx === -1) return true;

				const cached = temp.glinks[idx];
				if (cached.expires > Date.now()) {
					Object.assign(item, cached.data);
					proc++;
					return false;
				}

				temp.glinks.splice(idx, 1); // 过期删除
				return true;
			});

			for (let i = 0; i < pending.length; i += size) {
				// 当前批次
				const batch = pending.slice(i, i + size);

				await Promise.all(batch.map(async (item) => {
					const res = await base.post(config.$aliyun.api.getLink, { drive_id: item.driveId, file_id: item.fileId }, { "Authorization": token, "X-Canary": "client=windows,app=adrive,version=v6.0.0" });

					if (!res || !res.url || res.code) {
						if (res.code == "AccessTokenInvalid") throw new Error("提示：<br/>访问令牌过期了，请刷新后重试~<br/>代码：" + res.code);
						if (res.code) {
							batch.forEach(item => item.dlink = `获取下载地址失败，服务器说：${res.code}，刷新后再试试吧~`);
						} else {
							throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
						}
					};

					batch.forEach(_item => {
						Object.assign(_item, res);
						temp.glinks.push({ id: _item.file_id, expires: (Date.now() + 5 * 60 * 1000), data: res });
					});

					proc++;
					$doc.find(".swal2-html-container").html(`已获取 ${proc} / ${pending.length} 个地址`);
				}));

				// 批次间休息
				if (i + size < pending.length) await base.sleep(1000);
			}

			return base.clone(items);
		},
		getSelectedList() {
			try {
				const list = [];
				const reactDom = document.querySelector(config.$aliyun.mount.list);
				const reactObj = base.findReact(reactDom, 1);
				const props = reactObj.pendingProps;
				if (props) {
					const fileList = props.dataSource;
					const selectedKeys = props.selectedKeys.split(",");
					fileList.forEach(val => {
						if (selectedKeys.includes(val.fileId)) {
							list.push(val);
						}
					});
				}
				return base.clone(list);
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[阿里云盘] 获取已勾选文件列表失败");
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/(drive)/.test(path)) return "home";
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
