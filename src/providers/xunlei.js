	/**
	 * 迅雷云盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $xunlei = {
		addPageListener() {
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) {
					return message.error("提示：<br/>请勾选要保存到网盘的文件哦~");
				}
				message.info("提示：<br/>因网盘限制，请保存到自己网盘后再去下载哦~");
				await base.sleep(500);
				document.querySelector(".saveToCloud").click();
			});
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$xunlei !== true) return;
			base.adaptiveThemeOverride([
				["#3f85ff", temp.color],
				["63,133,255,.1", base.hexToRgba(`${temp.color}20`)],
				["#2670ea", `${temp.color}D0`],
				["#619bff", `${temp.color}D0`],
				["#ecf3ff", `${temp.color}10`],
				["#f6faff", `${temp.color}10`],
				["#1a2845", `${temp.color}20`],
				["#0f2035", `${temp.color}20`],
				["#308bfd", `${temp.color}20`],
				["#eee", `${temp.color}20`],
			], "other");
			base.addStyle(`${mount}-xunlei`, "style", `.web-header{background:linear-gradient(0deg,${temp.color}D0,${temp.color})}`);
		},
		addButton() {
			base.waitForKeyElements(config.$xunlei.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="xunlei-button pl-button"><i class="xlpfont xlp-download"></i><span style="font-size:13px;margin-left:6px;">下载助手</span>
					<ul class="pl-dropdown-menu" style="top:34px;">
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
			base.waitForKeyElements(config.$xunlei.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="td-button active color-button pl-button" style="border-radius:8px">
					<i class="xlpfont xlp-download"></i><span class="text">下载助手</span>
					<ul class="pl-dropdown-menu reverse" style="bottom:35px;">
						<li class="pl-button-mode pl-button-save"><i class="xlpfont xlp-file-upload" style="width:15px;height:15px;font-size:15px"></i><span>转存后下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</button>`);
				element.append($button);
			});
		},
		addInitButton() {
			base.waitForKeyElements(config.$xunlei.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="xunlei-button pl-button-init"><i class="xlpfont xlp-download"></i><span style="font-size:13px;margin-left:6px;">点我点亮</span></div>`);
				$button.click(base.showInitDialog);
				element.prepend($button);
			});
			base.waitForKeyElements(config.$xunlei.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="td-button active color-button pl-button-init" style="border-radius:8px"><i class="xlpfont xlp-download"></i><span class="text">点我点亮</span></button>`);
				$button.click(base.showInitDialog);
				element.append($button);
			});
		},
		_getCaptchaSign(clientId, version, host, deviceId, timestamp) {
			// 基础参数
			let currentHash = `${clientId}${version}${host}${deviceId}${timestamp}`;
			// 12 层哈希的盐值
			const salts = [
				"o6b11ImBwJA1KSNMTALjL0xMkMjTP",
				"oVHCQaox9N6+R91GY63sbxci9K9ymFl",
				"XReS2zbwYB/+vUnYDwZ",
				"O56ssQHYiK5enUTKaV",
				"sGKNxaX7aUzpjJ2n+/2f1I0",
				"1oyQWde2s4zvz",
				"ziq13Yyc6HUXr3477c20PJfwBjg7ux",
				"xKMXTJmlEqamEpkWfp6WeP1qZezdCA",
				"rUA",
				"XVIzRTbY7MGdUXn0+qLjw",
				"aGrpbD3EUDGo0wmvaKPDGxVRaNVN6",
				"ieQk/"
			];
			// 循环进行 12 层哈希计算
			for (let i = 0; i < salts.length; i++) {
				currentHash = md5(currentHash + salts[i]);
			}
			// 最终返回验证值
			return `1.${currentHash}`;
		},
		async getToken(force = false, title = true) {
			if (!this.getToken.lock) this.getToken.lock = Promise.resolve();
			return this.getToken.lock = this.getToken.lock.then(async () => {
				if (title) {
					$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>获取状态中~</div>`);
				}

				let creds = {}, cap = {};
				let userId = "", clientId = "", credsKey = "", capKey = "";

				const clientVersion = "1.92.62";
				const timestamp = Date.now();

				// 提取信息
				const rawDeviceId = base.getStorage("deviceid") || "";
				const deviceId = /(\w{32})/.exec(rawDeviceId?.split?.(",")?.[0])?.[0] || ""; // 32 位设备 ID

				for (let i = 0; i < localStorage.length; i++) {
					const key = localStorage.key(i);
					const val = base.getStorage(key);

					if (key.startsWith("credentials_")) {
						creds = val || {};
						userId = creds?.user_id || "";
						clientId = key.split("_")[1];
						credsKey = key;
						capKey = `captcha_${clientId}`;
					} else if (key.startsWith("captcha_")) {
						cap = val || {};
						if (!clientId) {
							clientId = key.split("_")[1];
							capKey = key;
							credsKey = `credentials_${clientId}`;
						}
					}
				}

				// 基本校验，无客户端 ID 或设备 ID 直接抛错
				if (!clientId || !deviceId) throw new Error(`错误：<br/>请先登录网盘后再获取文件呢~`);

				// 检查并刷新 Credentials
				const credsExpiresAt = creds?.expires_at ? new Date(creds.expires_at).getTime() : 0;
				// 提前 60 秒算作过期，防止临界点请求失效
				const isCredsExpired = force || !creds?.access_token || Date.now() >= (credsExpiresAt - 60000);

				if (isCredsExpired) {
					if (!creds?.refresh_token) throw new Error(`错误：<br/>登录凭证已过期，且未检测到刷新令牌，请重新登录网盘~`);

					$doc.find(".loading-popup .swal2-html-container").html(`<div>登录凭证过期，正在获取新凭证~</div>`);

					try {
						const credsRes = await base.post(config.$xunlei.api.getAccessToken, {
							client_id: clientId,
							grant_type: "refresh_token",
							refresh_token: creds.refresh_token
						}, {
							"Content-Type": "application/json",
							"x-action": "401",
							"x-client-id": clientId,
							"x-device-id": rawDeviceId,
							"x-device-sign": deviceId,
							"x-protocol-version": "301",
							"x-sdk-version": "3.4.20"
						});

						if (credsRes?.access_token) {
							creds = {
								...creds,
								...credsRes,
								expires_at: new Date(timestamp + (credsRes.expires_in || 43200) * 1000).toISOString()
							};
							userId = creds.user_id || userId;
							base.setStorage(credsKey, creds);
						} else {
							throw new Error(credsRes?.error_description || credsRes?.error || "未知错误");
						}
					} catch (e) {
						throw new Error(`错误：<br/>身份凭证刷新失败：${e.message || e}`, { cause: e });
					}
				}

				// 检查并刷新 Captcha
				const capExpiresAt = cap?.expires_at ? new Date(cap.expires_at).getTime() : 0;
				const isCapExpired = force || !cap?.token || Date.now() >= (capExpiresAt - 60000);

				if (isCapExpired) {
					$doc.find(".loading-popup .swal2-html-container").html(`<div>验证令牌过期，正在获取新令牌~</div>`);

					try {
						const capRes = await base.post(config.$xunlei.api.getCaptchaToken, {
							client_id: clientId,
							action: "get:/drive/v1/about",
							device_id: deviceId,
							meta: {
								username: "",
								phone_number: "",
								email: "",
								package_name: location.host,
								client_version: clientVersion,
								captcha_sign: this._getCaptchaSign(clientId, clientVersion, location.host, deviceId, timestamp.toString()),
								timestamp: timestamp.toString(),
								user_id: userId
							}
						}, { "Content-Type": "application/json" });

						if (capRes?.captcha_token) {
							cap = {
								token: capRes.captcha_token,
								expires_at: new Date(timestamp + capRes.expires_in * 1000).toString()
							};
							base.setStorage(capKey, cap);
						} else {
							throw new Error(capRes?.error_description || capRes?.error || "未知错误");
						}
					} catch (e) {
						throw new Error(`错误：<br/>验证令牌刷新失败：${e.message || e}`, { cause: e });
					}
				}

				// 终极校验
				if (!creds?.access_token || !cap?.token) throw new Error(`错误：<br/>获取令牌失败，请重新登录网盘~`);

				return { credentials: creds, captcha: cap, device_id: deviceId };
			});
		},
		async getFileUrl(item, index, isRetry = false) {
			if (item.downloadUrl) return { index, downloadUrl: item.downloadUrl };

			// 获取当前内存中的 token
			const token = await this.getToken(false, false).catch(e => {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[迅雷云盘] 获取令牌失败");
			});

			const res = await base.get(config.$xunlei.api.getLink + item.id, {
				"Authorization": `${token.credentials?.token_type} ${token.credentials?.access_token}`,
				"Content-Type": "application/json",
				"X-Captcha-Token": token.captcha.token,
				"X-Device-Id": token.device_id
			});

			if (res.web_content_link) {
				return { index, downloadUrl: res.web_content_link };
			} else {
				// 令牌过期
				if (res.error_code == 9) {
					// 递归重试一次，isRetry=true 防止死循环
					if (!isRetry) {
						await this.getToken(true, false);
						return await this.getFileUrl(item, index, true);
					} else {
						return { index, downloadUrl: "获取下载地址失败，服务器说：页面的验证令牌过期了，请再重新获取一次吧~" };
					}
				}
				return {
					index,
					downloadUrl: `获取下载地址失败，${res.error_description ? "服务器说：" + res.error_description : "刷新后再试试吧~"}`
				};
			}
		},
		async getLink() {
			const selects = this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => item.kind !== "drive#file")) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			if (temp.page === "home") {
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
						throw new Error(e?.message || base.toString(e) || "[迅雷云盘] 获取下载地址失败");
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
					dir: v => v.kind === "drive#folder",
					name: v => v.name,
					size: v => v.size,
					link: v => v.downloadUrl,
					morror: v => base.getMirrorList(v, config.$xunlei.api.mirror),
				},
				headers: {},
				convert: {},
				dom: {
					tooltip: config.$xunlei.dom,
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
				const doms = document.querySelectorAll(`[class*="SourceListItem__item--"]`), list = [];
				if (doms.length) for (const dom of doms) {
					const domVue = dom.__vue__;
					if (domVue?.selected?.includes?.(domVue.info.id)) list.push(domVue.info);
				}
				return base.clone(list);
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[迅雷云盘] 获取已勾选文件列表失败");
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
