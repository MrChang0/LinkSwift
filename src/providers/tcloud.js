	/**
	 * 天翼云盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $tcloud = {
		greenerPage() {
			base.waitForKeyElements(".advertising-mask", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements("a.client-download.nav-block", (tag) => {
				tag.fadeOut();
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$tcloud !== true) return;
			base.adaptiveThemeOverride([
				["#2b89ea", temp.color],
				["#1874d3", `${temp.color}F0`],
				["#1890ff", temp.color],
				["#388fc9", temp.color],
				["#0087ff", temp.color],
				["#255697", temp.color],
				["#3ea6ff", `${temp.color}80`],
				["#1d52f2", temp.color],
				["#3699ff", `${temp.color}D0`],
				["#f4f9fe", `${temp.color}10`],
				["#eaf5ff", `${temp.color}20`],
			], "other");
		},
		addButton() {
			const $button = $(`<div class="pl-button tcloud-button">
				下载助手&nbsp;
				<i aria-label="icon:caret-down" class="anticon anticon-caret-down">
					<svg viewBox="0 0 1024 1024" data-icon="caret-down" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false">
						<path d="M840.4 300H183.6c-19.7 0-30.7 20.8-18.5 35l328.4 380.8c9.4 10.9 27.5 10.9 37 0L858.9 335c12.2-14.2 1.2-35-18.5-35z"></path>
					</svg>
				</i>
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
			$button.find(".pl-dropdown-menu").css({ "position": "absolute", "left": "-1px" });
			base.waitForKeyElements(config.$tcloud.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				$button.find(".pl-dropdown-menu").css({ "top": "28px" });
				element.prepend($button);
			});
			base.waitForKeyElements(config.$tcloud.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				$button.css({ "height": "28px", "border-radius": "15px" });
				$button.find(".pl-dropdown-menu").css({ "top": "25px" });
				element.prepend($button);
			});
		},
		addInitButton() {
			const $button = $(`<div class="tcloud-button pl-button-init">点我点亮</div>`);
			$button.click(base.showInitDialog);
			base.waitForKeyElements(config.$tcloud.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				element.prepend($button);
			});
			base.waitForKeyElements(config.$tcloud.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				$button.css({ "height": "28px", "border-radius": "15px" });
				element.prepend($button);
			});
		},
		async getToken() {
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取状态~</div>`);
			const res = await base.getFinal(config.$tcloud.api.getAccessToken, undefined, true);
			const accessToken = res.match(/accessToken=(\w+)/)?.[1];
			if (accessToken) {
				base.setStorage("accessToken", accessToken);
				$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>获取成功，令牌已缓存~</div>`);
				return accessToken;
			}
			return undefined;
		},
		async getFileUrl(item, index, token) {
			if (item.downloadUrl) {
				return {
					index,
					downloadUrl: item.downloadUrl
				}
			};
			const time = Date.now();
			let url = `${config.$tcloud.api.getLink}?fileId=${item.fileId}`;
			let _sign = `AccessToken=${token}&Timestamp=${time}`;
			if (item.shareId) {
				url += `&dt=1&shareId=${item.shareId}`;
				_sign += `&dt=1`;
			}
			_sign += `&fileId=${item.fileId}`;
			if (item.shareId) {
				_sign += `&shareId=${item.shareId}`;
			}
			const res = await base.get(url, { "Accept": "application/json;charset=UTF-8", "Sign-Type": 1, "Accesstoken": token, "Timestamp": time, "Signature": md5(_sign).toString() });
			if (res.res_code == 0) {
				return { index, downloadUrl: res.fileDownloadUrl };
			} else if (res.errorcode == "InvalidSessionKey") {
				return { index, downloadUrl: "提示：<br/>请先登录网盘~" };
			} else if (res.res_code == "ShareNotFoundFlatDir") {
				return { index, downloadUrl: "提示：<br/>请[转存]文件，之后再👉前往[我的网盘]中下载哦~" };
			} else {
				return { index, downloadUrl: "获取下载地址失败，刷新后再试试吧~" + (res.res_code ? res.res_code : "") };
			}
		},
		async getLink() {
			let selects = this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => item.isFolder)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			selects = selects.filter(item => !item.isFolder)
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取状态~</div>`);
			const token = base.getStorage("accessToken") || await this.getToken().catch(e => {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[天翼云盘] 获取令牌失败");
			});
			if (!token) {
				throw new Error("提示：<br/>请先登录网盘~");
			}
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>获取缓存成功~</div>`);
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
					throw new Error(e?.message || base.toString(e) || "[天翼云盘] 获取下载地址失败");
				});
				res.forEach(val => {
					selects[val.index].downloadUrl = val.downloadUrl;
				});
				await base.sleep(1000);
			}
			temp.files = [selects, {
				get: {
					dir: v => v.isFolder,
					name: v => v.fileName,
					size: v => v.size,
					link: v => v.downloadUrl,
				},
				headers: {},
				convert: {},
				dom: {
					tooltip: config.$mcloud.dom,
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
		getSelectedList() {
			try {
				let selects1 = document.querySelector(".c-file-list")?.__vue__?.selectedList;
				if (selects1?.length) return selects1;
				let selects2 = document.querySelector(".info-detail")?.__vue__?.fileDetail;
				if (selects2) return [selects2];
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[天翼云盘] 获取已勾选文件列表失败");
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/web\/main/.test(path)) return "home";
			if (/^\/web\/share/.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
			this.getToken();
		},
	};
