	/**
	 * 中国移动云盘 / 和彩云
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $mcloud = {
		addPageListener() {
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) return message.error("提示：<br/>请先勾选要下载的文件哦~");
				if (selections.every(item => !item.contentID && !item.contentName)) return message.error("提示：<br/>请打开文件夹后再勾选文件~");
				message.info("提示：<br/>因网盘限制，只能够通过页面直接下载哦~");
				await base.sleep(500);
				document.querySelector(".btn-top.btn-top_dl").click();
			});
		},
		greenerPage() {
			base.waitForKeyElements(".adv_swiper_menu", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".client-bubble", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".avs-box", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".top-adv-swiper", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".client_download_icon", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".document_top_memberCenter", (tag) => {
				$(tag[0]).click(() => {
					Swal.fire({
						...temp.swalDefault,
						html: `<iframe style="height:700px; width:440px; border:0;" src="https://vip.yun.139.com/vip/"></iframe>`,
						didOpen(toast) {
							const iframe = toast.querySelector('iframe');
							const updateHeight = () => {
								iframe.style.height = (window.innerHeight - 100) + 'px';
							};
							updateHeight();
							window.addEventListener('resize', updateHeight);
							toast._resizeHandler = updateHeight;
						},
						willClose(toast) {
							// 清理事件监听器
							window.removeEventListener('resize', toast._resizeHandler);
						},
						allowOutsideClick: false,
						showCloseButton: true,
						showConfirmButton: false,
					});
				});
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$mcloud !== true) return;
			base.adaptiveThemeOverride([
				["#3181f9", temp.color],
				["#5a9afa", temp.color],
				["#98c0fc", `${temp.color}D0`],
				["#2d76e5", `${temp.color}D0`],
				["49,129,249,.08", base.hexToRgba(`${temp.color}20`)],
			]);
		},
		addButton() {
			base.waitForKeyElements(config.$mcloud.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="pl-button mcloud-button btn-top">
					<span class="mcloud-btn">下载助手</span>
					<ul class="pl-dropdown-menu" style="top:36px; left:0; letter-spacing:normal;">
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
				element.prepend($button);
			});
			base.waitForKeyElements(config.$mcloud.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<div class="pl-button mcloud-share-button">
					<span class="mcloud-btn">下载助手</span>
					<ul class="pl-dropdown-menu" style="top:36px; left:0; letter-spacing:normal;">
						<li class="pl-button-mode pl-button-save"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>直接下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</div>`);
				element.prepend($button);
			});
		},
		addInitButton() {
			const $button = $(`<div class="pl-button-init"><span class="mcloud-btn">点我点亮</span></div>`);
			$button.click(base.showInitDialog);
			base.waitForKeyElements(config.$mcloud.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				$button.addClass("mcloud-button");
				element.prepend($button);
			});
			base.waitForKeyElements(config.$mcloud.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				$button.addClass("mcloud-share-button").css({ "cursor": "pointer" });
				element.prepend($button);
			});
		},
		getRandomString(len) {
			len = len || 16;
			const $chars = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678";
			const maxPos = $chars.length;
			let pwd;
			for (let i = 0; i < len; i++) {
				pwd += $chars.charAt(Math.floor(Math.random() * maxPos));
			}
			return pwd;
		},
		utob(str) {
			const u = String.fromCharCode;
			return str.replace(/[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g, (t) => {
				if (t.length < 2) {
					const e = t.charCodeAt(0);
					return e < 128 ? t : e < 2048 ? u(192 | e >>> 6) + u(128 | 63 & e) : u(224 | e >>> 12 & 15) + u(128 | e >>> 6 & 63) + u(128 | 63 & e);
				}
				const e = 65536 + 1024 * (t.charCodeAt(0) - 55296) + (t.charCodeAt(1) - 56320);
				return u(240 | e >>> 18 & 7) + u(128 | e >>> 12 & 63) + u(128 | e >>> 6 & 63) + u(128 | 63 & e);
			});
		},
		getSign(e, t, a, n) {
			let i;
			if (t) {
				const s = Object.assign({}, t);
				i = JSON.stringify(s),
					i = i.replace(/\s*/g, ""),
					i = encodeURIComponent(i);
				const c = i.split(""),
					u = c.sort();
				i = u.join("");
			}
			const A = md5(base.encodeBase(this.utob(i)));
			const l = md5(a + ":" + n);
			return md5(A + l).toUpperCase();
		},
		async getFileUrl(item, index) {
			if (item.downloadUrl) return {
				index,
				downloadUrl: item.downloadUrl
			};
			if (this.detectPage() === "home") {
				const body = {
					fileId: item.contentID
				}
				const time = new Date(+new Date() + 8 * 3600 * 1000).toJSON().substr(0, 19).replace("T", " ");
				const key = this.getRandomString(16);
				const sign = this.getSign(undefined, body, time, key);
				const getCookie = (name) => {
					const cname = name + "=";
					const ca = document.cookie.split(";");
					for (let i = 0; i < ca.length; i++) {
						const c = ca[i].trim();
						if (c.indexOf(cname) == 0) return c.substring(cname.length, c.length);
					}
					return "";
				}
				const res = await base.post(config.$mcloud.api.getLink, body, {
					"Authorization": getCookie("authorization"),
					"Caller": "web",
					"Content-Type": "application/json;charset=UTF-8",
					"CMS-DEVICE": "default",
					"Mcloud-Channel": "1000101",
					"Mcloud-Client": "10701",
					"Mcloud-Sign": time + "," + key + "," + sign,
					"Mcloud-Version": "7.14.2",
					"X-DeviceInfo": "||9|7.17.0|edge||||windows 10||zh-CN|||",
					"X-Huawei-ChannelSrc": "10000034",
					"X-Inner-Ntwk": "2",
					"X-M4C-Caller": "PC",
					"X-M4C-Src": "10002",
					"X-SvcType": "1",
					"X-Yun-Api-Version": "v1",
					"X-Yun-App-Channel": "10000034",
					"X-Yun-Channel-Source": "10000034",
					"X-Yun-Client-Info": "||9|7.17.0|edge||||windows 10||zh-CN|||||",
					"X-Yun-Module-Type": "100",
					"X-Yun-Svc-Type": "1",
					"X-Yun-Url-Type": "3"
				});
				if (res.success) {
					return { index, downloadUrl: res.data.url };
				} else {
					return { index, downloadUrl: "获取下载地址失败，服务器未返回有效数据，刷新后再试试吧~" };
				}
			}
			if (this.detectPage() === "share") {
				const vueDom = document.querySelector(".main_file_list").__vue__;
				const res = await base.post(config.$mcloud.api.getShareLink, `linkId=${vueDom.linkID}&contentIds=${item.path}&catalogIds=`, { "Content-Type": "application/x-www-form-urlencoded" });
				if (res.code == 0) {
					return { index, downloadUrl: res.data.redrUrl };
				} else {
					return { index, downloadUrl: "获取下载地址失败，服务器未返回有效数据，刷新后再试试吧~" };
				}
			}
		},
		async getFilesUrl(items, token) {
			// TODO: 先预留着
		},
		async getLink() {
			let selects = this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => !item.contentID && !item.contentName)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			if (temp.page === "home") {
				selects = selects.filter(item => item.contentID && item.contentName && item.contentSuffix);
				const batchSize = 15;
				let proc = 0;
				$doc.find(".loading-popup .loading-title").html(`地址获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
				for (let i = 0; i < selects.length; i += batchSize) {
					const batch = selects.slice(i, i + batchSize);
					const queue = [];
					batch.forEach((item, localIndex) => {
						const globalIndex = i + localIndex;
						queue.push(this.getFileUrl(item, globalIndex)
							.then(val => {
								proc++;
								$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
								return val;
							}));
					});
					const res = await Promise.all(queue).catch(e => {
						if (e instanceof Error) throw e;
						throw new Error(e?.message || base.toString(e) || "[中国移动云盘] 获取下载地址失败");
					});
					res.forEach(val => (selects[val.index].downloadUrl = val.downloadUrl));
					await base.sleep(1000);
				}
			} else {
				throw new Error("提示：<br/>页面错误~");
			}
			temp.files = [selects, {
				get: {
					dir: v => (v.dirEtag || v.caName),
					name: v => (v.contentName || v.coName),
					size: v => (v.contentSize || v.coSize),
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
				let selects1 = document.querySelector(".main_file_list")?.__vue__?.selectList?.map?.(val => val.item);
				if (selects1?.length) return selects1;

				const vueDom = document.querySelector(".home-page")?.__vue__;
				const fileList = vueDom._computedWatchers.fileList.value;
				const dirList = vueDom._computedWatchers.dirList.value;
				const selectedFileIndex = vueDom.selectedFile;
				const selectedDirIndex = vueDom.selectedDir;
				const selectFileList = fileList.filter((v, i) => {
					return selectedFileIndex.includes(i);
				});
				const selectDirList = dirList.filter((v, i) => {
					return selectedDirIndex.includes(i);
				});
				return [...selectFileList, ...selectDirList];
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[中国移动云盘] 获取已勾选文件列表失败");
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/w/.test(path)) return "home";
			if (/^\/link|shareweb/.test(path)) return "share";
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
