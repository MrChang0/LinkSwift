export default {
		/**
		 * 创建浮动指示框
		 * @description 一个究极好用的指示框，支持监听元素悬停事件动态改变位置，亦能显示文件名与大小
		 * @author 油小猴
		 * @author hmjz100
		 * @fires .${mount}.tip - 鼠标移动事件触发指示框定位
		 * @see {@link temp.color} 使用全局主题色渲染文件大小信息
		 */
		createTip() {
			let tooltip = document.querySelector(`.${mount}.tooltip`);
			let ticking = false; // 用于 rAF 节流
			let currentTarget = null;

			// 更新位置
			const updatePosition = (x, y) => {
				if (!tooltip) return;
				let X = x + 10;
				let Y = y + 20;
				const clientWidth = document.documentElement.clientWidth;
				const clientHeight = document.documentElement.clientHeight;
				const scrollLeft = document.documentElement.scrollLeft || document.body.scrollLeft;
				const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
				if (X + tooltip.offsetWidth > clientWidth + scrollLeft) {
					X = clientWidth + scrollLeft - tooltip.offsetWidth;
				}
				if (X < scrollLeft) {
					X = scrollLeft;
				}
				if (Y + tooltip.offsetHeight > clientHeight + scrollTop) {
					Y = clientHeight + scrollTop - tooltip.offsetHeight;
				}
				if (Y < scrollTop) {
					Y = scrollTop;
				}
				// 使用 translate3d 的性能远高于 top/left，它不触发布局计算，还拥有 GPU 加速
				tooltip.style.transform = `translate3d(${X}px, ${Y}px, 0)`;
			};

			// 内容渲染
			const renderContent = (target) => {
				const { title, } = target.dataset;
				let html, dual = false;

				if (title) {
					html = `<span>${title}</span>`;
				} else {
					const nameEl = target.querySelector(".name");
					const sizeEl = target.querySelector(".size");
					const name = nameEl ? nameEl.textContent : "";
					const sizeText = sizeEl ? sizeEl.textContent : "";

					html = `<span>${name}</span>`;
					if (sizeText) {
						dual = true;
						html += `<span style="background-color:${temp.color}">${sizeText}</span>`;
					}
				}

				if (!tooltip) {
					tooltip = document.createElement("div");
					tooltip.className = "pl-tooltip";
					tooltip.style.position = "absolute";
					tooltip.style.willChange = "transform"; // 告知浏览器提前准备层合成
					tooltip.style.pointerEvents = "none"; // 防止指示框挡住鼠标导致抖动
					temp.mount[0].appendChild(tooltip);
				}

				if (dual) {
					tooltip.classList.add("dual");
				} else {
					tooltip.classList.remove("dual");
				}

				tooltip.innerHTML = html;
				tooltip.style.display = "flex";
			};

			// 事件处理
			const handleMove = (e) => {
				if (!currentTarget) return;

				// 获取坐标，PointerEvent 统一了 clientX/Y
				const x = e.pageX;
				const y = e.pageY;

				if (!ticking) {
					// 使用 requestAnimationFrame 节流，确保每帧只更新一次位置
					requestAnimationFrame(() => {
						updatePosition(x, y);
						ticking = false;
					});
					ticking = true;
				}
			};

			const handleOver = (e) => {
				const target = e.target.closest(`.${mount}.tip`);
				if (!target) return;

				currentTarget = target;
				renderContent(target);
				updatePosition(e.pageX, e.pageY);
			};

			const handleOut = (e) => {
				// 只有离开到非 tooltip/${mount}.tip 区域才隐藏
				const related = e.relatedTarget;
				if (!related || !related.closest(`.${mount}.tip, .${mount}.tooltip`)) {
					currentTarget = null;
					if (tooltip) tooltip.style.display = "none";
				}
			};

			// 事件监听
			document.addEventListener("pointerover", handleOver);
			document.addEventListener("pointermove", handleMove, { passive: true }); // 使用 passive: true 提升滚动性能
			document.addEventListener("pointerout", handleOut);
		},

		/**
		 * 创建加载状态弹窗
		 * @author 油小猴
		 * @description 生成包含旋转动画的加载容器
		 */
		createLoading() {
			return $(`<div class="pl-loading"><div class="pl-loading-box"><div><div></div><div></div></div></div></div>`);
		},

		/**
		 * 获取镜像列表
		 * @author 油小猴
		 * @description 根据原始地址和镜像域名列表生成多个镜像地址，支持多线程下载。
		 * 每个镜像地址会根据 thread 参数生成多个重复地址（通过添加 `&` 符号区分）。
		 * @param {String} link - 原始下载地址
		 * @param {Array<String>} mirror - 镜像域名数组
		 * @param {Number} [thread=2] - 每个镜像生成的线程数（地址重复次数），默认为 2
		 * @returns {String} 所有镜像地址组成的字符串，每行一个地址
		 *
		 * @example
		 * getMirrorList("https://example.com/file.zip", ["mirror1.com", "mirror2.com"], 2)
		 * // 返回:
		 * // https://mirror1.com/file.zip
		 * // https://mirror1.com/file.zip&
		 * // https://mirror2.com/file.zip
		 * // https://mirror2.com/file.zip&
		 */
		getMirrorList(link, mirror, thread = 2) {
			try {
				const host = new URL(link).host;
				const mirrors = [];
				for (let i = 0; i < mirror.length; i++) {
					for (let j = 0; j < thread; j++) {
						const item = link.replace(host, mirror[i]) + "&".repeat(j);
						mirrors.push(item);
					}
				}
				return mirrors.join("\n");
			} catch {
				return undefined
			}
		},

		/**
		 * 添加页面元素监听
		 * @author 油小猴
		 * @author hmjz100
		 * @description 详见代码
		 */
		addPageListener() {
			$doc.on("click", `.${mount}[action="settings"][type]`, async (e) => {
				e.preventDefault();
				const target = $(e.currentTarget);
				const type = target.attr("type");
				if (!type) base.showSetting(target);
				switch (type) {
					case "idm": base.showIDMSetting(target); break;
					case "curl": base.showSetting(target); break;
					case "aria2":
					case "mdm": base.showAria2Setting(target, type); break;
					case "bitcomet": base.showBitcometSetting(target); break;
					case "abdm": base.showABDMSetting(target); break;
					default: break;
				}
			});
			$doc.on("change", ".listener-rpc-select", async (e) => {
				const target = $(e.currentTarget);
				const selectedIndex = target.val();
				const type = target.data("type");
				const list = base.getValue(`setting_${type}_rpc`);
				if (selectedIndex === "new") {
					return base.fillRpcInputs($(".listener-rpc-input"), {});
				} else if (list[selectedIndex]) {
					list.forEach(item => {
						item.default = false;
					});
					list[selectedIndex].default = true;
					base.setValue(`setting_${type}_rpc`, list);
					base.fillRpcInputs($(".listener-rpc-input"), list[selectedIndex]);
				}
			});
			$doc.on("input", ".listener-rpc-input", async (e) => {
				const target = $(e.currentTarget);
				let type = target.data("type");
				if (!type) return;
				type = type.split(".")
				const list = base.getValue(`setting_${type[0]}_rpc`);
				const value = target.val();
				let selectedIndex = $(".listener-rpc-select option:selected").val();
				if (selectedIndex === "new") {
					list.forEach((item) => {
						item.default = false;
					});
					list.push({
						domain: "",
						port: "",
						path: "",
						default: true
					});
					base.setValue(`setting_${type[0]}_rpc`, list);
					selectedIndex = list.length - 1
				}
				list[selectedIndex][type[1]] = value;
				base.setValue(`setting_${type[0]}_rpc`, list)
				const select = $(".listener-rpc-select");
				let options;
				if (type[0] === "idm") {
					options = list.map((item, index) => {
						return `<option value="${index}"${item.default ? " selected" : ""}>${item.id ? item.id : "0"}</option>`;
					}).join("")
				} else {
					options = list.map((item, index) => {
						return `<option value="${index}"${item.default ? " selected" : ""}>${item.domain ? item.domain : ""}:${item.port ? item.port : ""}${item.path ? item.path : ""}</option>`;
					}).join("")
				};
				select.html(`${options}<option value="new">+ 创建新项目</option>`);
			});
			$doc.on("click", ".listener-rpc-delete", async (e) => {
				e.preventDefault();
				const target = $(e.currentTarget);
				const type = target.data("type");
				let list = base.getValue(`setting_${type}_rpc`);
				const selectedIndex = parseInt($(".listener-rpc-select option:selected").val(), 10);
				if (Number.isNaN(selectedIndex) || !confirm("您确定要删除此项目吗？")) return;
				list = list.filter((_, i) => i !== selectedIndex);
				if (list.length === 0) return alert("至少保留一个配置");
				const newDefaultIndex = selectedIndex === 0 ? 0 : selectedIndex - 1;
				list[newDefaultIndex].default = true;
				base.setValue(`setting_${type}_rpc`, list);
				const select = $(".listener-rpc-select");
				const options = list.map((item, index) => {
					return `<option value="${index}"${item.default ? " selected" : ""}>${item.domain ? item.domain : ""}:${item.port ? item.port : ""}${item.path ? item.path : ""}</option>`;
				}).join("");
				select.html(`${options}<option value="new">+ 创建新项目</option>`);
				base.fillRpcInputs($(".listener-rpc-input"), list[newDefaultIndex]);
			});
			$doc.on("click", ".listener-rpc-test", async (e) => {
				e.preventDefault();
				const target = $(e.currentTarget);
				const type = target.data("type");
				const selectedIndex = $(".listener-rpc-select option:selected").val();
				const list = base.getValue(`setting_${type}_rpc`);
				const text = target.find("span");
				const originalHtml = text.html();
				if (selectedIndex === "new" || target.data("testing") === "true") return;
				if (list[selectedIndex]) {
					target.data("testing", "true");
					text.html("等待");
					target.css({ "opacity": "0.9" });
					const selected = list[selectedIndex];
					let result = "fail";
					if (type === "aria2" || type === "mdm") {
						const version = await base.requestAria2(type, selected, "aria2.getVersion").catch(() => null);
						const isMDM = version?.server?.startsWith("Mister Download Manager") || version?.enabledFeatures?.some(feature => feature.startsWith("Mister Download Manager"));
						if (version?.version && (type === "aria2" || isMDM)) result = "success";
					} else if (type === "abdm") {
						const domain = selected.domain,
							port = selected.port;
						result = await base.testConnectToABDM(domain, port);
					}
					if (result === "success") {
						text.html("成功");
						target.css({ "background-color": "#52c41a" });
					} else {
						text.text(type === "mdm" && !selected.token?.trim() ? "请填写密钥" : "失败");
						target.css({ "background-color": "#cb1616" });
					}
					target.css({ "opacity": "" });
					await base.sleep(3000);
					target.data("testing", "false");
					text.html(originalHtml);
					target.css({ "background-color": "" });
				}
			});
			$doc.on("click", ".listener-open-setting", (e) => {
				base.showSetting(e);
			});
			$doc.on("click", ".listener-open-idm-setting", (e) => {
				base.showIDMSetting(e);
			});
			$doc.on("click", ".listener-open-aria2-setting", (e) => {
				base.showAria2Setting(e);
			});
			$doc.on("click", ".listener-open-bitcomet-setting", (e) => {
				base.showBitcometSetting(e);
			});
			$doc.on("click", ".listener-open-abdm-setting", (e) => {
				base.showABDMSetting(e);
			});
			$doc.on("click", ".listener-open-updatelog", () => {
				base.showUpdate();
			});
			$doc.on("click", ".listener-open-beautify", () => {
				base.showBeautify();
			});
			$doc.on("click", ".listener-unregister", async (e) => {
				e.preventDefault();
				message.warning("正在“注入”设置项目...");
				const list = base.getValue("setting_init");
				delete list.code;
				delete list.license;
				base.setValue("setting_init", list);
				base.delValue("baidu_access_token");
				base.delValue("quark_social_token");
				location.reload();
			});
			$doc.on("change", ".listener-terminal", async (e) => {
				base.setValue("setting_curl_terminal", e.currentTarget.value);
			});
			$doc.on("click", ".listener-color", async (e) => {
				const target = $(e.currentTarget).closest(".listener-color").length > 0 ? $(e.currentTarget).closest(".listener-color") : $(e.currentTarget);
				const parent = target.closest(".pl-color");
				const mask = target.find(".mask");
				const color = target.data("color");
				if (color && parent.length > 0 && mask.length > 0) {
					parent.find(".this").remove();
					mask.append(`<div class="this"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"></use></svg></div>`);
					const list = base.getValue("setting_ui_theme")
					list.color = color;
					base.setValue("setting_ui_theme", list);
					base.addPanLinkerStyle();
				}
			});
			$doc.on("change", ".listener-theme", async (e) => {
				const list = base.getValue("setting_ui_theme");
				list.custom[e.currentTarget.dataset.type] = e.currentTarget.checked;
				base.setValue("setting_ui_theme", list);
			});
			$doc.on("click", ".pl-button-mode", async (e) => {
				temp.mode = e.currentTarget.dataset.mode;
				if (!temp.mode) return;
				if (!base.isType(temp.main?.getLink).includes("function")) return;
				Swal.fire({
					...temp.swalDefault,
					showConfirmButton: false,
					allowOutsideClick: false,
					allowEscapeKey: false,
					allowEnterKey: false,
					title: "获取中",
					html: `...`,
					footer: "如果选的文件较多，请耐心等待获取完成哦！",
					customClass: {
						popup: "loading-popup",
						header: "loading-header",
						title: "loading-title",
						content: "loading-content",
						input: "loading-input",
						footer: "loading-footer"
					},
					willOpen: async () => {
						Swal.showLoading();
						await temp.main.getLink().catch(e => {
							// 错误信息和堆栈
							let msg = (e instanceof Error) ? e.message : String(e || "未知错误");
							let displayMsg = msg;
							// 如果已经包含格式化字符，则直接使用，否则补全格式
							if (!msg.includes("：<br/>")) {
								msg = displayMsg = `非常规错误：<br/>${msg}`;
								displayMsg += `<br/>请截图控制台的报错内容，向开发者反馈。`
							};
							message.error(displayMsg);

							const consoleMsg = msg.replaceAll("：<br/>", "：").replaceAll("<br/>", " ");
							const consoleStack = (e instanceof Error && e.stack) ? e.stack?.split?.('\n')?.slice?.(1)?.join?.('\n') : "无堆栈信息";
							base.console.error(`【LinkSwift】Error\n${consoleMsg}\n堆栈：\n${consoleStack}`);
							return;
						});
					},
				});
			});
		},
};
