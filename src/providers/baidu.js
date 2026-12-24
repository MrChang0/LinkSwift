	/**
	 * 百度网盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $baidu = {
		async getToken() {
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取授权状态~</div>`);
			// 获取授权状态
			const authorize = await base.getFinal(config.$baidu.api.getAccessToken, { Origin: "", Referer: "" }, true);
			let accessToken;
			// 判断授权情况
			if (authorize.includes("authorize")) {
				$doc.find(".loading-popup .loading-title").html(`授权获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取授权页面~</div>`);
				// 没授权，先获取授权的页面
				const html = await base.get(config.$baidu.api.getAccessToken, {}, "text", false);
				// 提取页面的发送确认授权的参数
				const bdstoken = html.match(/name="bdstoken"\s+value="([^"]+)"/)?.[1];
				const client_id = html.match(/name="client_id"\s+value="([^"]+)"/)?.[1];
				const data = {
					grant_permissions_arr: "netdisk",
					bdstoken: bdstoken,
					client_id: client_id,
					response_type: "token",
					display: "page",
					grant_permissions: "basic,netdisk"
				};
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在自动确认授权~</div>`);
				// 发送请求达到自动进行授权
				await base.post(config.$baidu.api.getAccessToken, base.stringify(data), { Origin: "", Referer: "", "Content-Type": "application/x-www-form-urlencoded" });
				// 再次获取授权状态
				const res2 = await base.getFinal(config.$baidu.api.getAccessToken, { Origin: "", Referer: "" }, true);
				accessToken = res2.match(/access_token=([^&]+)/)?.[1];
			} else if (authorize.includes("access_token=")) {
				accessToken = authorize.match(/access_token=([^&]+)/)?.[1];
			}
			// 统一处理令牌结果
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			if (accessToken) {
				$doc.find(".loading-popup .swal2-html-container").html(`<div>授权成功，令牌已缓存~</div>`);
				base.setValue("baidu_access_token", accessToken);
				return accessToken;
			} else {
				return ""
			};
		},
		async getShareData() {
			// 前置
			const url = new URL(location.href);
			const locals = unsafeWindow?.locals?.dump?.();

			// 参数们
			const surl = url.pathname.split('/').pop().replace(/^1(.{22})$/, '$1');
			const pwd = localStorage.getItem(`${surl}_pwd`) || localStorage.getItem(`1${surl}_pwd`) || url.searchParams.get('pwd');
			const baidu_id = document?.cookie?.split?.('BAIDUID=')?.[1]?.split?.(';')?.[0];
			const share_uk = locals?.share_uk?.value;
			const share_id = locals?.shareid?.value;
			const bds_token = locals?.bdstoken?.value;
			const js_token = unsafeWindow?.jsToken;
			const se_key = unsafeWindow?.currentSekey || unsafeWindow?.cache?.list?.config?.params?.sekey;

			return {
				share: {
					id: share_id,
					url: surl,
					pwd: pwd,
					uk: share_uk,
				},
				baidu: {
					id: baidu_id,
					token: bds_token
				},
				jsToken: js_token,
				sekey: se_key
			}
		},
		addPageListener() {
			$doc.on("mouseenter mouseleave click", ".pl-button.g-dropdown-button", (e) => {
				if (e.type === "mouseleave") {
					$(e.currentTarget).removeClass("button-open");
				} else {
					$(e.currentTarget).addClass("button-open");
					$(e.currentTarget).find(".pl-dropdown-menu").show();
				}
			});
			$doc.on("mouseleave", ".pl-button.g-dropdown-button .pl-dropdown-menu", (e) => {
				$(e.currentTarget).hide();
			});
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) {
					return message.error("提示：<br/>请勾选要保存到网盘的文件哦~");
				}
				message.info("提示：<br/>因网盘限制，请保存到自己网盘后再去下载哦~");
				await base.sleep(500);
				document.querySelector(".tools-share-save-hb, .bottom-save-path-wrap").click();
			});
		},
		greenerPage() {
			temp.page = temp.main.detectPage();
			base.waitForKeyElements(".wp-s-header-user__vip-center", (tag) => {
				tag.remove();
			}, true);
			base.waitForKeyElements(".wp-s-header-user__create-team-content", (tag) => {
				tag.remove();
			}, true);
			base.waitForKeyElements(".app-user-vip-center-box.vip-center-type-2", (tag) => {
				tag.remove();
			}, true);
			base.waitForKeyElements(".wp-s-header__vip-btn-tip", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".app-user-vip-center-tip", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements("#web-header-text-s-45", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".wp-s-header__vip-btn", (tag) => {
				tag.text("会员中心")
			}, true);
			base.waitForKeyElements(".KQcHyA", (tag) => {
				tag.text("会员中心")
			}, true);
			base.waitForKeyElements(".gOIbzPb", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".wp-s-header-user__create-team-title", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".web-header-ad-item", (tag) => {
				tag.fadeOut();
			});
			base.waitForKeyElements(".wp-s-header__game-entry", (tag) => {
				tag.fadeOut();
			}, true)
			base.waitForKeyElements(".btn-img-tips", (tag) => {
				tag.fadeOut();
			}, true)
			base.waitForKeyElements(".nd-operate-guidance", (tag) => {
				tag.fadeOut();
			}, true)
			base.waitForKeyElements(".module-operation-content", (tag) => {
				tag.fadeOut();
				document.querySelector(".operate-guide-close").click();
				document.querySelector(".module-canvas").click();
			}, true)
			base.waitForKeyElements(`[class*="module-"][class*="-box"]:not(.module-box), [class*="module-"][class*="-mask"]`, (tag) => {
				tag.fadeOut();
				tag.find(".close-mask").click();
			}, true)
			base.waitForKeyElements(".newIcon", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".u-badge__content.is-dot", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".wp-side-options.g-clearfix", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".wp-s-header-user__drop-channel", (tag) => {
				tag.fadeOut();
			}, true);
			// 旧版分享页-工具栏-在手机查看
			base.waitForKeyElements(`.g-button[title*="手机"]`, (tag) => {
				tag.fadeOut();
			}, true)
			base.waitForKeyElements(".yike-entrance", (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements("div.dialog-gray:has(.dialog-close):has(.tip-body):has(~ .module-canvas)", (tag) => {
				tag.find(".dialog-close").click();
				$(".module-canvas").click();
			}, true)

			// back pc motivate 回端激励
			base.waitForKeyElements(".wp-s-header ~ div:not([class]):has(.nd-custom-btn)", (tag) => {
				if (!tag.text().includes("客户端")) return;
				tag.remove();
			}, true)
			base.waitForKeyElements(".pc-client-fullscreen-modal", (tag) => {
				tag.hide();
				tag.find(".pc-client-modal-close").click();
			}, true)
			base.waitForKeyElements(".nd-bottom-right-popover:has(.nd-custom-popover-close)", (tag) => {
				tag.hide();
				tag.find(".nd-custom-popover-close").click();
			}, true)
			base.waitForKeyElements(".wp-s-aside-nav__sub-bottom > a.wp-aside-nav__pc-client-button", (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements(".open-pc-menu-wrap, .menu-open-pc-wrap", (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements(`.nd-invoke-app-btn > .nd-custom-btn-wrapper:has(img.BdPc[src*="Bdpc.png"])`, (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements(`.wp-s-aside-nav__main-item.wp-s-aside-nav__nav-tooltip:has(img[src*="wAIUtHEN+698AAAAABJRU5ErkJggg=="])`, (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements(`.client-popover-anchor > .new-disk-call-client-img`, (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements(`.subscribe-guide-bubble__body > .subscribe-guide-bubble__close`, (tag) => {
				tag.click();
			}, true)

			base.waitForKeyElements("a.tools__item", (tag) => {
				if (tag.attr("linked")) return;
				if (tag.attr("href")) {
					try {
						const url = new URL(tag.closest("a").attr("href"));
						url.search;
						url.hash = url.hash.replace(/\?(.*?)(#|$)/, "$2")
						tag.attr("href", url.href)
					} catch { }
				}
				tag.attr("linked", true)
			}, true);
			base.waitForKeyElements("p.wp-s-aside-nav__main-item-text", (tag) => {
				if (tag.attr("linked")) return;
				if (tag.closest("a").attr("href")) {
					try {
						const url = new URL(tag.closest("a").attr("href"));
						url.search;
						url.hash = url.hash.replace(/\?(.*?)(#|$)/, "$2")
						tag.closest("a").attr("href", url.href)
					} catch { }
				}
				if (tag.is(`:contains("插件"), :contains("相册"), :contains("笔记")`) && tag.closest("a").attr("target") !== "_blank") {
					tag.closest("a").fadeOut();
				} else {
					tag.text(tag.text().replace("百度", ""));
				}
				tag.attr("linked", true)
			}, true);
			base.waitForKeyElements(`dd[node-type="header-link"]`, (tag) => {
				tag.children().each((_, element) => {
					const tag = $(element);
					if (!tag.attr("node-type")) return;
					const type = tag.attr("node-type");
					if (
						type !== "disk-home" &&
						type !== "mbox-homepage" &&
						type !== "find-apps"
					) {
						tag.fadeOut();
					}
				});
			}, true);
			base.waitForKeyElements(".__yunguanjia", (tag) => {
				tag.html(`<div class="yunguanjia-list __yunguanjia row g-clearfix _item sel">
					<span type="radio" class="radio-box _radioInput __yunguanjiaRadio">
						<span class="device-name">添加我的电脑</span>
					</span>
					<div class="__yunguanjiaTips radio-tips" style="display:block;">
						用电脑下载并登录最新百度网盘客户端，即自动完成添加。
						<a href="//pan.baidu.com/download" target="_blank">下载百度网盘客户端</a>
						<br/>由 <a href="https://github.com/hmjz100/LinkSwift/" target="_blank">LinkSwift</a> 修复该选项
					</div>
				</div>`);
			}, true)
			// 分享页
			if (temp.page === "share") {
				base.waitForKeyElements(`iframe[src^="/buy/ad"]`, (tag) => tag.remove(), true);
				base.addStyle(`${mount}-share-greener`, "style", `
					body,#init-new.init-new,#layoutApp{background-color:#FFF!important;background:#FFF!important}
					#app > #layoutApp #bd-main:has(.bd-left){display:flex;flex:1;justify-content:center}
					#app > #layoutApp #bd-main > .bd-aside-ad{display:none!important}
					iframe[src="/buy/ad/home"]{display:none!important}
				`, `.${mount}`);
			}
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$baidu !== true) return;
			temp.page = temp.main.detectPage();
			// 一朵可爱捏
			if (temp.page === "share") base.addStyle(`${mount}-share-theme`, "style", `
				body,#init-new.init-new,#layoutApp{background-color:#DCEFFE!important;background:#DCEFFE url(https://nd-static.bdstatic.com/m-static/disk-share/widget/pageModule/init-new/image/init-bg_1708266.png) no-repeat center center!important}
				#init-new.init-new .init-new-content{display:block;background:#ffffff33;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-right: 1.5px solid #ffffff33;}
				#app > #layoutApp #bd-main:has(.bd-left){display:flex;flex:1;justify-content:center}
				#app > #layoutApp #bd-main > .bd-aside-ad{display:none!important}
				#app > #layoutApp #bd-main > .bd-left{background:#ffffffC0;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);margin:0;flex:1;padding-top:20px}
				.module-share-bottom-bar,.share-list .module-list,.module-list-view .JS-list-view-item,.share-list-header:hover,.share-multi-list-toolbar-row>.share-list-toolbar{background:transparent}
				.module-list-view .JS-list-view-item:hover, .module-list-view .hover-item,.module-list-view .JS-item-active{background:var(--pl-c-15,#ffffff15)}
			`, `body`, "prepend");
			// 非旧版主页
			if (temp.main.detectPage() !== "home") {
				base.adaptiveThemeOverride([
					["#717fff", temp.color],
					["#717FFF", temp.color],
					["#06a8ff", temp.color],
					["#06A8FF", temp.color],
					["#06a7ff", temp.color],
					["#06A7FF", temp.color],
					["#dcdfe6", temp.color],
					["#DCDFE6", temp.color],
					["#0095ff", temp.color],
					["#0095FF", temp.color],
					["#09aaff", temp.color],
					["#09AAFF", temp.color],
					["#0ca6ff", temp.color],
					["#0CA6FF", temp.color],
					["#5040ff", temp.color],
					["#5040FF", temp.color],
					["#454d5a", temp.color],
					["#454D5A", temp.color],
					["#a2abbd", temp.color],
					["#A2ABBD", temp.color],
					["#030b1a", temp.color],
					["#030B1A", temp.color],
					["#afb3bf", temp.color],
					["#AFB3BF", temp.color],
					["#ff436a", temp.color],
					["#FF436A", temp.color],
					["#03081a", temp.color],
					["#03081A", temp.color],
					["#2974b6", temp.color],
					["#2974B6", temp.color],
					["#0596e6", temp.color],
					["#0596E6", temp.color],
					["#C3EAFF", temp.color],
					["#c0d9fe", `${temp.color}50`],
					["#0098EA", `${temp.color}D0`],
					["#38b9ff", `${temp.color}D0`],
					["#38B9FF", `${temp.color}D0`],
					["#42d8ff", `${temp.color}D0`],
					["#42D8FF", `${temp.color}D0`],
					["#a48dff", `${temp.color}D0`],
					["#A48DFF", `${temp.color}D0`],
					["#6b79f2", `${temp.color}D0`],
					["#6B79F2", `${temp.color}D0`],
					["#9c86f2", `${temp.color}90`],
					["#9C86F2", `${temp.color}90`],
					["#83d3ff", `${temp.color}90`],
					["#83D3FF", `${temp.color}90`],
					["#C4D8F4", `${temp.color}90`],
					["#fafafc", `${temp.color}20`],
					["#FAFAFC", `${temp.color}20`],
					["#f5fbff", `${temp.color}20`],
					["#F5FBFF", `${temp.color}20`],
					["#b4e5ff", `${temp.color}20`],
					["#B4E5FF", `${temp.color}20`],
					["#f0faff", `${temp.color}20`],
					["#F0FAFF", `${temp.color}20`],
					["#c4d8f4", `${temp.color}20`],
					["#f1f3f8", `${temp.color}15`],
					["#F1F3F8", `${temp.color}15`],
					["#f2faff", `${temp.color}10`],
					["#F2FAFF", `${temp.color}10`],
					["#eef9fe", `${temp.color}10`],
					["#EEF9FE", `${temp.color}10`],
					["#f7f9fc", `${temp.color}10`],
					["#F7F9FC", `${temp.color}10`],
					["#f5f6fa", `${temp.color}10`],
					["#F5F6FA", `${temp.color}10`],
					["#b4e5ff", `${temp.color}10`],
					["#B4E5FF", `${temp.color}10`],
					["#e6f6ff", `${temp.color}10`],
					["#E6F6FF", `${temp.color}10`],
					["0,149,255", base.hexToRgba(temp.color)],
					["30, 175, 255", base.hexToRgba(temp.color)],
					["6, 167, 255, 0.1", base.hexToRgba(`${temp.color}1a`)],
					["6,167,255,.1", base.hexToRgba(`${temp.color}1a`)],
					["6,167,255,.23", base.hexToRgba(`${temp.color}3b`)],
					["164,141,255,.2", base.hexToRgba(`${temp.color}30`)],
					["196,182,255,.2", base.hexToRgba(`${temp.color}20`)],
					["113,127,255,.2", base.hexToRgba(`${temp.color}40`)],
					["3,8,26,.6", base.hexToRgba(`${temp.color}D0`)],
					["255,32,102,.4", base.hexToRgba(`${temp.color}66`)],
					["72,166,248,.7", base.hexToRgba(`${temp.color}66`)],
					// disk_share_v2 --share-color-brand hover active disabled
					["#258aff", `${temp.color}`],
					["#469cff", `${temp.color}90`],
					["#1c68bf", `${temp.color}D0`],
					["#a8d0ff", `${temp.color}10`],
					["#e9f3ff", `${temp.color}20`], // --share-tonal-button-bg
					// gr-doc-reader
					["#e9f6fe", `${temp.color}20`], // .gr-icon-catalog.is-open-catalog
					["#d7eefc", `${temp.color}30`], // .gr-icon-catalog.is-open-catalog
				]);
			};
			if (["home", "share"].includes(temp.main.detectPage())) base.addStyle(`${mount}-baidu`, "style", `
				#layoutMain,.DxdbeCb{border-radius:10px;border-bottom-left-radius:0;border-bottom-right-radius:0;background:#ffffffA0!important}
				.KPDwCE,
				.DxdbeCb .OFaPaO .tanwePYr,
				.xGLMIab .fufHyA:hover,
				.module-search-timeline .form-box
				{background:#ffffffA0!important}
				.KPDwCE .JDeHdxb,
				.NHcGw .AuPKyz,
				.xGLMIab .tvPMvPb,
				.xGLMIab .FcQMwt,
				.cazEfA .yfHIsP,
				.hscjZ4QL .bbxnZ0Bq .ehnyLxWZ span,
				.module-topToolBar,
				.module-timeline-view .timeline-title-curday
				{background:transparent!important;border-bottom:0}
				.MdLxwM{background :#FFF!important}
				.aside-absolute-container{position:absolute!important}
				.aside-absolute-container .QGOvsxb .remainingSpaceUi_span{background:#8af248!important;border-radius:10px 0 0 10px;border-right:#FFF 1px solid;border-bottom:#FFF 1px solid}
				.xtJbHcb .CDaavKb .KQcHyA{background:rgb(244,207,0)!important;padding:8px 15px}
				.xtJbHcb .web-header-nav-new-version-inner{background:var(--pl-c)!important;padding:8px 15px;line-height:15px;width:auto;height:auto}
				a{transition:all.2s!important}
				.verify-input input{padding-left:0!important;text-align:center!important}
				.verify-input input:focus{border:2px solid ${temp.color}!important}
				[data-theme=light] .vp-video-page-card .vp-video-page-card__video-detail{color:#030b1a}
				dt.level-1{background:#fd6d65!important}
				dt.level-2{background:#f3a723!important}
				dt.level-1 i.desc-arrow{border-bottom:10px solid #dd6966!important}
				dt.level-2 i.desc-arrow{border-bottom:10px solid #d29633!important}
				`, `.${mount}`);
			base.adaptiveThemeOverride([
				["#717fff", temp.color],
				["#717FFF", temp.color],
				["#06a8ff", temp.color],
				["#06A8FF", temp.color],
				["#06a7ff", temp.color],
				["#06A7FF", temp.color],
				["#dcdfe6", temp.color],
				["#DCDFE6", temp.color],
				["#0095ff", temp.color],
				["#0095FF", temp.color],
				["#09aaff", temp.color],
				["#09AAFF", temp.color],
				["#0ca6ff", temp.color],
				["#0CA6FF", temp.color],
				["#5040ff", temp.color],
				["#5040FF", temp.color],
				["#454d5a", temp.color],
				["#454D5A", temp.color],
				["#a2abbd", temp.color],
				["#A2ABBD", temp.color],
				["#030b1a", temp.color],
				["#030B1A", temp.color],
				["#afb3bf", temp.color],
				["#AFB3BF", temp.color],
				["#ff436a", temp.color],
				["#FF436A", temp.color],
				["#03081a", temp.color],
				["#03081A", temp.color],
				["#2974b6", temp.color],
				["#2974B6", temp.color],
				["#0596e6", temp.color],
				["#0596E6", temp.color],
				["#C3EAFF", temp.color],
				["#c0d9fe", `${temp.color}50`],
				["#0098EA", `${temp.color}D0`],
				["#38b9ff", `${temp.color}D0`],
				["#38B9FF", `${temp.color}D0`],
				["#42d8ff", `${temp.color}D0`],
				["#42D8FF", `${temp.color}D0`],
				["#a48dff", `${temp.color}D0`],
				["#A48DFF", `${temp.color}D0`],
				["#6b79f2", `${temp.color}D0`],
				["#6B79F2", `${temp.color}D0`],
				["#9c86f2", `${temp.color}90`],
				["#9C86F2", `${temp.color}90`],
				["#83d3ff", `${temp.color}90`],
				["#83D3FF", `${temp.color}90`],
				["#C4D8F4", `${temp.color}90`],
				["#fafafc", `${temp.color}20`],
				["#FAFAFC", `${temp.color}20`],
				["#f5fbff", `${temp.color}20`],
				["#F5FBFF", `${temp.color}20`],
				["#b4e5ff", `${temp.color}20`],
				["#B4E5FF", `${temp.color}20`],
				["#f0faff", `${temp.color}20`],
				["#F0FAFF", `${temp.color}20`],
				["#c4d8f4", `${temp.color}20`],
				["#f1f3f8", `${temp.color}15`],
				["#F1F3F8", `${temp.color}15`],
				["#f2faff", `${temp.color}10`],
				["#F2FAFF", `${temp.color}10`],
				["#eef9fe", `${temp.color}10`],
				["#EEF9FE", `${temp.color}10`],
				["#f7f9fc", `${temp.color}10`],
				["#F7F9FC", `${temp.color}10`],
				["#f5f6fa", `${temp.color}10`],
				["#F5F6FA", `${temp.color}10`],
				["#b4e5ff", `${temp.color}10`],
				["#B4E5FF", `${temp.color}10`],
				["#e6f6ff", `${temp.color}10`],
				["#E6F6FF", `${temp.color}10`],
				["0,149,255", base.hexToRgba(temp.color)],
				["30, 175, 255", base.hexToRgba(temp.color)],
				["6, 167, 255, 0.1", base.hexToRgba(`${temp.color}1a`)],
				["6,167,255,.1", base.hexToRgba(`${temp.color}1a`)],
				["6,167,255,.23", base.hexToRgba(`${temp.color}3b`)],
				["164,141,255,.2", base.hexToRgba(`${temp.color}30`)],
				["196,182,255,.2", base.hexToRgba(`${temp.color}20`)],
				["113,127,255,.2", base.hexToRgba(`${temp.color}40`)],
				["3,8,26,.6", base.hexToRgba(`${temp.color}D0`)],
				["255,32,102,.4", base.hexToRgba(`${temp.color}66`)],
				["72,166,248,.7", base.hexToRgba(`${temp.color}66`)],
			], "other");
		},
		addButton() {
			// 旧版主页
			base.waitForKeyElements(config.$baidu.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="g-dropdown-button pl-button">
					<div class="g-button g-button-blue color-button"><span class="g-button-right"><em class="icon icon-download" style="color:#FFF;"></em><span class="text" style="width:60px;">下载助手</span></span></div>
					<div class="menu" style="color:${temp.color};border-color:${temp.color};width:auto;z-index:41;">
						<div class="g-button-menu pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></div>
						<div class="g-button-menu pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></div>
						<div class="g-button-menu pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></div>
						<div class="g-button-menu pl-button-mode" data-mode="mdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>MDM 下载</span></div>
						<div class="g-button-menu pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></div>
						<div class="g-button-menu pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></div>
						<div class="g-button-menu pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></div>
						<div class="g-button-menu pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></div>
						<div class="g-button-menu pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></div>
					</div>
				</div>`);
				element.prepend($button);
			});
			// 新版主页
			base.waitForKeyElements(config.$baidu.mount.main, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "main") return;
				const $button = $(`<div class="wp-s-agile-tool-bar__h-group pl-button">
					<div class="wp-s-agile-tool-bar__h-action is-need-left-sep is-main color-button">
						<button class="u-button nd-file-list-toolbar-action-item u-button--primary u-button--small is-round is-has-icon pl-button color-button">
							<i class="u-icon u-icon-download"></i>
							<span>下载助手</span>
						</button>
						<ul class="dropdown-list nd-common-float-menu pl-dropdown-menu">
							<li class="sub cursor-p pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
							<li class="sub cursor-p pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
							<li class="sub cursor-p pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
							<li class="sub cursor-p pl-button-mode" data-mode="mdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>MDM 下载</span></li>
							<li class="sub cursor-p pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
							<li class="sub cursor-p pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
							<li class="sub cursor-p pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
							<li class="sub cursor-p pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
							<li class="sub cursor-p pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
						</ul>
					</div>
				</div>`);
				element.prepend($button);
			});
			// 青春版主页
			base.waitForKeyElements(config.$baidu.mount.main, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "youth") return;
				const $button = $(`<div class="wp-s-agile-tool-bar__h-group pl-button">
					<div class="wp-s-agile-tool-bar__h-action is-need-left-sep is-main color-button">
						<button class="u-button nd-file-list-toolbar-action-item u-button--primary u-button--small is-round is-has-icon pl-button color-button" style="font-size:14px;font-weight:700">
							<i class="u-icon u-icon-more"></i>
							<span>网盘助手</span>
						</button>
						<ul class="dropdown-list nd-common-float-menu pl-dropdown-menu">
							<li class="sub cursor-p pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
							<li class="sub cursor-p pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
							<li class="sub cursor-p pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
						</ul>
					</div>
				</div>`);
				element.prepend($button);
			});
			// 旧版分享
			base.waitForKeyElements(config.$baidu.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<a class="g-button tools-share-V20-btn save_btn pl-button color-button" style="padding:0;">
					<span class="g-button-right" style="padding-left:10px">
						<em class="icon icon-download" style="color:#fff;line-height:27px"></em>
						<span class="text" style="width:auto;">下载助手</span>
					</span>
					<ul class="dropdown-list nd-common-float-menu pl-dropdown-menu" style="top:37px">
						<li class="sub cursor-p pl-button-mode pl-button-save"><em class="icon noicon-zhuancun_bai" style="width:15px"></em><span>保存后下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="mdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>MDM 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</a>`);
				element.after($button);
			});
			// 新版分享
			base.waitForKeyElements(config.$baidu.mount.share_v2, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="wp-base-button wp-base-button--primary wp-base-button--middle pl-button color-button" style="width: 128px; min-width: 128px; height: 36px; padding: 0px; border-radius: 8px; font-size: 14px; font-weight: 500; line-height: 24px;">
					<span class="wp-base-button__content" aria-hidden="true" style="width: 16px; height: 16px; font-size: 16px;"><svg aria-hidden="true"><use href="#wp-icon-download" xlink:href="#wp-icon-download"></use></svg></span>
					<span class="wp-base-button__content">下载助手</span>
					<ul class="pl-dropdown-menu reverse" style="bottom:34px">
						<li class="sub cursor-p pl-button-mode pl-button-save"><svg class="pl-icon" aria-hidden="true"><use xlink:href="#wp-icon-save-disk"></use></svg><span>保存后下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="mdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>MDM 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</button>`);
				base.waitForKeyElements(".wp-base-button.wp-base-button--primary.wp-base-button--middle", (element) => {
					element[0].attributes.forEach(function (attr) {
						if (attr?.name?.startsWith?.("data-v-")) $button.attr(attr.name, "");
					});
					element.find(".wp-base-button__content")?.[0].attributes.forEach(function (attr) {
						if (attr?.name?.startsWith?.("data-v-")) $button.find(".wp-base-button__content").attr(attr.name, "");
					});
				}, true);
				element.append($button);
			});
		},
		addInitButton() {
			// 旧版主页
			base.waitForKeyElements(config.$baidu.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="g-dropdown-button pl-button-init" style="opacity:0.5"><div style="color:#FFF;" class="g-button g-button-blue color-button"><span class="g-button-right"><em class="icon icon-download" style="color:#FFF;"></em><span class="text" style="width:60px;">点我点亮</span></span></div></div>`);
				$button.click(base.showInitDialog);
				element.prepend($button);
			});
			// 新版主页
			base.waitForKeyElements(config.$baidu.mount.main, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || (temp.page !== "main" && temp.page !== "youth")) return;
				const $button = $(`<div class="wp-s-agile-tool-bar__h-group pl-button-init">
					<div class="wp-s-agile-tool-bar__h-action is-need-left-sep is-main color-button">
						<button class="u-button nd-file-list-toolbar-action-item u-button--primary u-button--small is-round is-has-icon pl-button color-button" style="font-size:14px;font-weight:700">
							<i class="u-icon u-icon-download"></i>
							<span>点我点亮</span>
						</button>
					</div>
				</div>`);
				$button.click(base.showInitDialog);
				element.prepend($button);
			});
			// 旧版分享
			base.waitForKeyElements(config.$baidu.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<a class="g-button tools-share-V20-btn save_btn pl-button-init color-button" href="javascript:;">
					<span class="g-button-right">
						<em class="icon icon-download" style="color:#FFF;line-height:27px"></em>
						<span class="text" style="width:auto;">点我点亮</span>
					</span>
				</a>`)
				$button.click(base.showInitDialog);
				element.after($button);
			});
			// 新版分享
			base.waitForKeyElements(config.$baidu.mount.share_v2, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="wp-base-button wp-base-button--primary wp-base-button--middle pl-button-init color-button" style="width: 128px; min-width: 128px; height: 36px; padding: 0px; border-radius: 8px; font-size: 14px; font-weight: 500; line-height: 24px;">
					<span class="wp-base-button__content" aria-hidden="true" style="width: 16px; height: 16px; font-size: 16px;"><svg aria-hidden="true"><use href="#wp-icon-download" xlink:href="#wp-icon-download"></use></svg></span>
					<span class="wp-base-button__content">点我点亮</span>
				</button>`);
				base.waitForKeyElements(".wp-base-button.wp-base-button--primary.wp-base-button--middle", (element) => {
					element[0].attributes.forEach(function (attr) {
						if (attr?.name?.startsWith?.("data-v-")) $button.attr(attr.name, "");
					});
					element.find(".wp-base-button__content")?.[0].attributes.forEach(function (attr) {
						if (attr?.name?.startsWith?.("data-v-")) $button.find(".wp-base-button__content").attr(attr.name, "");
					});
				}, true);
				$button.click(base.showInitDialog);
				element.append($button);
			});
		},
		async getFilesUrl(items, token) {
			if (base.isType(items) !== "array") return [];
			items = items.filter(item => !item.isdir);

			const size = 50;
			let proc = 0;

			const pending = items.filter(item => {
				const idx = temp.glinks.findIndex(c => c.id == item.fs_id);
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
				const fsids = JSON.stringify(batch.map(item => item.fs_id));

				const url = new URL(config.$baidu.api.getLink);
				url.searchParams.set("fsids", fsids);
				url.searchParams.set("access_token", token);

				const res = await base.get(url, { "User-Agent": config.$baidu.api.ua.downloadLink });

				if (!res || res.errno !== 0 || !res.list) {
					if (res.errno === 112) throw new Error("提示：<br/>页面已过期，请刷新后重试~<br/>代码：" + res.errno);
					if (res.errno === 9013) throw new Error("提示：<br/>您的账号已被限制获取直链。<br/>可尝试修改密码以解除~<br/>代码：" + res.errno);
					if (res.errno === 9019) {
						base.delValue("baidu_access_token");
						throw new Error("提示：<br/>访问令牌已过期，再获取一次吧~<br/>代码：" + res.errno);
					}
					if (res.errno || res.errmsg) {
						batch.forEach(item => item.dlink = `获取下载地址失败，${(res.errno || res.errmsg) ? "服务器说：" + (res.errno && res.errmsg ? res.errno + " - " + res.errmsg : (res.errmsg || res.errno)) + "。" : "刷新后再试试吧~"}`);
					} else {
						throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
					}
				}

				batch.forEach(_item => {
					const item = res?.list?.find?.(li => li.fs_id == _item.fs_id);
					if (item) {
						Object.assign(_item, item);
						temp.glinks.push({ id: _item.fs_id, expires: (Date.now() + 4 * 60 * 60 * 1000), data: item });
					}
				});

				proc += res.list.length;
				$doc.find(".swal2-html-container").html(`已获取 ${proc} / ${items.length} 个地址`);

				// 批次间休息
				if (i + size < pending.length) await base.sleep(1000);
			}
			return base.clone(items);
		},
		async getShareFilesUrl(items, sData) {
			if (base.isType(items) !== "array") return [];
			items = items.filter(item => !item.isdir);

			let proc = 0;

			const pending = items.filter(item => {
				const idx = temp.glinks.findIndex(c => c.id == item.fs_id);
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

			for (const item of pending) {
				const url = new URL(config.$baidu.api.getShareLink);
				url.searchParams.set("sign", sData?.sign);
				url.searchParams.set("timestamp", sData?.timestamp);
				url.searchParams.set("bdstoken", sData.baidu.token);
				url.searchParams.set("logid", base.encodeBase(sData.baidu.id));
				url.searchParams.set("jsToken", sData.jsToken);

				const data = new URLSearchParams({
					"encrypt": 0,
					"product": "share",
					"uk": sData.share.uk,
					"primaryid": sData.share.id,
					"fid_list": JSON.stringify([item.fs_id])
				});
				if (sData.sekey) data.set("extra", JSON.stringify({ "sekey": sData.sekey }));

				const res = await base.post(url, data);

				if (!res || Number(res.errno) !== 0 || base.isType(res.list) == "undefined") {
					if (res.errno === -20) item.dlink = `<span>获取下载地址失败，服务器说：此文件大小超过可获取限制，需要<b>保存到网盘</b>后于网盘中下载。</span>`; // 验证码输入错误，请重试。
					if (res.errno === 112) throw new Error("提示：<br/>页面已过期，请刷新后重试~<br/>代码：" + res.errno);
					if (res.errno === 9019) {
						base.delValue("baidu_access_token");
						throw new Error("提示：<br/>访问令牌已过期，再获取一次吧~<br/>代码：" + res.errno);
					}
					if (res.errno || res.errmsg || res.show_msg) {
						item.dlink = `获取下载地址失败，${(res.errno || res.errmsg || res.show_msg) ? "服务器说：" + (res.errno && (res.errmsg || res.show_msg) ? res.errno + " - " + (res.errmsg || res.show_msg) : (res.errmsg || res.show_msg || res.errno)) + "。" : "刷新后再试试吧~"}`;
					} else {
						throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
					}
				}

				if (base.isType(res.list) === "string") item.dlink = `<span>获取下载地址失败，服务器说：此文件大小超过可获取限制，需要<b>保存到网盘</b>后于网盘中下载。</span>`;
				if (base.isType(res.list) === "array") {
					Object.assign(item, res.list[0]);
					if (item.dlink?.startsWith?.("http")) temp.glinks.push({ "id": item.fs_id, "expires": (Date.now() + 4 * 60 * 60 * 1000), "data": res.list[0] });
				};
				proc++
				$doc.find(".swal2-html-container").html(`已获取 ${proc} / ${items.length} 个地址`);

				// 批次间休息
				if (proc < pending.length) await base.sleep(1000);
			}
			return base.clone(items);
		},
		async getFilesList(dirs, accessToken, proc = 0) {
			let cnt = 0;
			async function get(targets) {
				let files = [];
				for (const dir of targets) {
					$doc.find(".loading-popup .loading-title").html(`文件获取中`);
					const url = `${config.$baidu.api.getFiles}&dir=${encodeURIComponent(dir.path)}&access_token=${accessToken}`;
					const res = await base.get(url, { "User-Agent": config.$baidu.api.ua.downloadLink });
					cnt++;
					if (res.list?.length && (res.errno === 0 || res.errmsg === "succ")) {
						const subFiles = res.list.filter(f => !f.isdir);
						proc += subFiles.length;
						$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} 个文件~</div><div>${dir.path}</div>`);
						files = files.concat(subFiles);
						const subDirs = res.list.filter(f => f.isdir);
						if (subDirs.length > 0) {
							files = files.concat(await get(subDirs));
						}
					}
					if (cnt >= 50) {
						$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} 个文件~</div><div>休息 3 秒...</div>`);
						await base.sleep(3000);
						cnt = 0;
					}
				}
				return files;
			};
			return await get(dirs);
		},
		async getLink() {
			let token = base.getValue("baidu_access_token") || await this.getToken().catch(e => {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[百度网盘] 获取令牌失败");
			});

			// 回退授权
			if (!token) {
				message.info("提示：<br/>稍后请在新标签页中授权助手哦~");
				base.delValue("baidu_access_token");
				await base.sleep(3300);
				GM_openInTab(config.$baidu.api.getAccessToken, { active: true, insert: true, setParent: true });
				let attempts = 0;
				const interval = setInterval(() => {
					if (base.getValue("baidu_access_token")) {
						clearInterval(interval);
						token = base.getValue("baidu_access_token")
					}
					attempts++;
					if (attempts > 120) {
						clearInterval(interval);
						throw new Error("提示：<br/>时间太长，我先撤下啦~");
					}
				}, 1000);
				return;
			}

			// 获取选择的文件列表
			const selects = await this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");

			$doc.find(".loading-popup .loading-title").html(`地址获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);

			let files = selects.filter(f => !f.isdir);
			const dirs = selects.filter(f => f.isdir);
			if (temp.page === "home" || temp.page === "main") {
				if (dirs.length > 0) files = files.concat(await this.getFilesList(dirs, token, files.length));
				if (!files.length) throw new Error("提示：<br/>文件夹是空的哦~");

				$doc.find(".loading-popup .loading-title").html(`地址获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);

				files = await this.getFilesUrl(files, token).catch(e => {
					if (e instanceof Error) throw e;
					throw new Error(e?.message || base.toString(e) || "[百度网盘] 获取下载地址失败");
				});
			} else if (temp.page === "share") {
				if (files.every(item => item.isdir === 1)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
				const shareData = await this.getShareData();
				const sign = await base.get(`${config.$baidu.api.getShareSign}&surl=1${shareData.share.url}$bdstoken=${shareData.baidu.token}&logid=${base.encodeBase(shareData.baidu.id)}`);
				if (sign?.data?.sign && sign?.data?.timestamp) {
					shareData.sign = sign.data.sign;
					shareData.timestamp = sign.data.timestamp;
				}
				files = await this.getShareFilesUrl(files, shareData, token).catch(e => {
					if (e instanceof Error) throw e;
					throw new Error(e?.message || base.toString(e) || "[百度网盘] 获取分享下载地址失败");
				});
			} else {
				throw new Error("提示：<br/>页面错误~");
			}

			temp.files = [files, {
				get: {
					dir: v => v.isdir === 1,
					name: v => (v.server_filename || v.filename),
					size: v => v.size,
					link: v => {
						if (!v.dlink || !v.dlink.startsWith("http")) return v.dlink;
						const url = new URL(v.dlink);
						url.searchParams.set("access_token", token);
						return url.href;
					},
				},
				headers: { "User-Agent": config.$baidu.api.ua.downloadLink },
				convert: {},
				dom: {
					tooltip: config.$baidu.dom,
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
				let list = [];
				// 3
				const fileList = unsafeWindow.document.querySelector(".file-list");
				if (fileList?.__vue__?.allFileList?.[0]) list = fileList.__vue__.allFileList.filter(item => !!item.selected);

				// 2
				const wpCore = unsafeWindow.document.querySelector(".wp-s-core-pan");
				if (wpCore?.__vue__?.selectedList?.[0]) list = wpCore.__vue__.selectedList;

				// 1
				const context = unsafeWindow.require?.("system-core:context/context.js");
				if (context?.instanceForSystem?.list?.getSelected?.()?.[0]) list = context.instanceForSystem.list.getSelected();

				// 0
				const share = this.getShareSelectedList();
				if (share?.[0]) list = share;

				return base.clone(list);
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[百度网盘] 获取已勾选文件列表失败");
			}
		},
		getShareSelectedList() {
			try {
				const toArray = (x) => {
					if (x && typeof x === 'object' && 'value' in x) x = x.value;
					return x ? Array.from(x) : [];
				};
				const root = unsafeWindow.document.querySelector('#app');

				// 有 ListView，多文件页
				const listView = base.findVueComponent('ListView', root);
				if (listView) {
					const { files, isSelected } = listView.props;
					return toArray(files).filter((f) => {
						try {
							return isSelected(f) || isSelected(String(f.fs_id)) || isSelected(f.fs_id);
						} catch (e) {
							return false;
						}
					});
				}

				// 无 ListView，单文件页；先看 ShareHeader 的 context
				const shareHeader = base.findVueComponent('ShareHeader', root);
				const context = shareHeader?.props?.context;
				if (context?.pageKind === 'single') {
					const file = toArray(context.files)[0];
					if (file) return [file];
				}

				// 无 ListView，单文件页；兜底，从预览组件拿 props.file
				const previewComp = base.findVueComponent(['DocViewer', 'FileInfoPreview', 'PicturePreview', 'AudioPreview', 'VideoPreview'], root);
				if (previewComp?.props?.file) return [previewComp.props.file];

				return [];
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[百度网盘][分享] 获取已勾选文件列表失败");
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/disk\/home/.test(path)) return "home";
			if (/^\/disk\/main/.test(path)) return "main";
			if (/^\/youth\/pan\/main/.test(path)) return "youth";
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
