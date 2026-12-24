	const $baiduAuthorize = {
		async initPanLinker() {
			base.registerMenuCommand();
			Swal.fire({
				...temp.swalDefault,
				showConfirmButton: false,
				allowOutsideClick: false,
				allowEscapeKey: false,
				allowEnterKey: false,
				html: `请稍后`,
				willOpen: () => {
					Swal.showLoading();
				},
			});
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				const url = new URL(location);
				const auth = new URL(config.$baidu.api.getAccessToken);
				const allowedClientIds = [
					auth.searchParams.get("client_id"),
					"L6g70tBRRIXLsY0Z3HwKqlRE", // pcstest_oauth
					"NqOMXF6XGhGRIGemsQ9nG0Na", // ES 文件管理器，Secret：SVT6xpMdLcx6v4aCR4wT8BBOTbzFO8LM
					"fSds3K4w43rw37tOqlQmTa2kDwaczK4U", // 小度智能词典笔专业版
					"TFwtw8uwHxpdkvVqVKdIlx1XqXUnr1zG", // 印象笔记
					"9dgBV9yesuBVOXaxls7aVHbLBLqU8yyg", // WPS文档
					"l9DdBOG4RYroMscmzK5OChdaGelgd92M", // 小猴云印PC版
					"Kyr013gHQBf2immy3fQt1jZ3nZVpiGAm", // 简单打印
					"iYCeC9g08h5vuP9UqvPHKKSVrKFXGa1v", // Alist
					"omiOnr2tYnN9vSyDErcVFWpPU2mZA7YO", // OpenList
					"QHOuRXiepJBMjtk0esLhrPoNlQyYd0mF", // mcp_server
					"IlLqBbU3GjQ0t46TRwFateTprHWl39zF",  // 百度手机助手
					"iG6ghsi9r0RR0jTFCrlvTjX9",  // 百度云的小测试 https://github.com/scusjs/baiduyun/blob/43785cd7eaab6741fe2a7de7cd3391920b94c9c7/bdy/config.ini
					"YgMAXXnP0Lziw0LPVbc6E4zm",  // 我的目的地 https://github.com/ymgd/weixinopen/blob/2e1f9e3d32616c3623547a8f25d330598337ba04/wechat-weapp-union/zndg/app.js#L64
				];
				if (
					/openapi.baidu.com\/oauth\/2.0\/authorize/.test(location.href) &&
					url.searchParams.get("response_type").includes("token") &&
					url.searchParams.get("scope").includes("netdisk") &&
					allowedClientIds.includes(url.searchParams.get("client_id"))
				) {
					const dialog = await Swal.fire({
						...temp.swalDefault,
						icon: "info",
						title: `提示`,
						html: `<p>(◍•ᴗ•◍) 你好呀，为了获取百度网盘文件的下载直链<br/>“下载助手” 需要你的授权，以获取网盘文件的访问令牌</p><br/>
						<p>由于在百度 OAuth 页面使用了其他应用的 Client ID<br/>所以显示的应用名称可能会有所不同，敬请理解</p><br/>
						<p>获取到的令牌仅用于调用百度网盘 API 生成直链<br/>不会用于其他用途，请放心授权</p>`,
						showConfirmButton: true,
						showDenyButton: true,
						allowOutsideClick: false,
						allowEscapeKey: false,
						allowEnterKey: false,
						confirmButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"/></svg> 授权`,
						denyButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg> 再想想`,
						position: "center"
					});
					if (dialog.isConfirmed) {
						base.waitForKeyElements("button#auth-allow", (element) => {
							element[0].click();
						}, true)
						return;
					}
					if (dialog.isDenied) {
						return await Swal.fire({
							...temp.swalDefault,
							icon: "question",
							title: `好吧(*￣3￣)╭`,
							html: "那就再想一想<br/>想好了就按下 “授权” 按钮吧~",
							timer: 180000,
							toast: true,
							timerProgressBar: true,
							showConfirmButton: false,
							showDenyButton: false,
							position: "bottom-end",
						});
					}
				} else if (/openapi.baidu.com\/oauth\/2.0\/login_success/.test(location.href)) {
					const int = setInterval(async () => {
						if (location.href.includes("access_token") && (location.href.includes("basic+netdisk") || location.href.includes("basic,netdisk"))) {
							clearInterval(int)
							const token = location.href.match(/access_token=(.*?)&/)[1];
							base.setValue("baidu_access_token", token);
							await Swal.fire({
								...temp.swalDefault,
								icon: "success",
								title: `成功啦`,
								html: `<p>(◍•ᴗ•◍) 您已<b>成功授权/授权过</b>脚本获取网盘访问令牌~</p><p>获取到的令牌<b>仅用于调用百度网盘 API 生成直链</b><br/>不会用于其他用途</p><p>等待 <span id="second">/</span> 秒之后将关闭此页面</p>`,
								timer: 5000,
								timerProgressBar: true,
								showConfirmButton: true,
								showDenyButton: false,
								allowOutsideClick: false,
								allowEscapeKey: false,
								allowEnterKey: false,
								confirmButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg> 关闭`,
								willOpen: () => {
									const secondSpan = document.getElementById("second");
									const interval = setInterval(() => {
										if (Swal.isVisible()) {
											const timeLeft = Swal.getTimerLeft();
											if (timeLeft !== null && timeLeft > 0) {
												secondSpan.textContent = (timeLeft / 1000).toFixed(2);
											}
										} else {
											clearInterval(interval);
										}
									}, 10);
								},
								didOpen(toast) {
									toast.addEventListener("mouseenter", () => {
										Swal.stopTimer();
									});
									toast.addEventListener("mouseleave", () => {
										Swal.resumeTimer();
									});
								},
								willClose: () => window.close()
							});
							return window.close();
						} else {
							clearInterval(int)
							Swal.close()
						}
					}, 1)
				} else {
					Swal.close()
				}
			} else {
				Swal.close()
			}
		}
	}
