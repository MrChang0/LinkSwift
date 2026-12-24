export default {
		/**
		 * 动态注入样式表
		 * @author 油小猴
		 * @author hmjz100
		 * @description 支持 `样式标签` `外链CSS` 注入，提供精准的 DOM 定位和插入位置控制
		 * @param {String} id - 样式元素 ID
		 * @param {"style"|"link"} tag - 标签类型（`style` 或 `link`）
		 * @param {String} css - CSS 内容或外链 URL
		 * @param {String} [_element=".{mount}"] - 定位基准元素选择器
		 * @param {"before"|"after"|"prepend"|"append"} [position="append"] - 插入位置
		 */
		addStyle(id, tag = "style", css, _element = `.${mount}`, position = "append") {
			base.waitForKeyElements(_element, (element) => {
				//const darkrender = $(".darkreader").length > 0 && this.isType(_element) === "string" && _element.includes(mount);
				const $styleDom = $(`[${mount}="${id}"], #${id}`);
				const $style = $(`<${tag}>`, {
					rel: "stylesheet",
					[mount]: id,
					//...darkrender ? { class: "darkreader" } : {} // 根据页面是否有 Dark Reader 类名的元素来决定是否加入 Dark Reader 豁免类名
				});
				tag === "style" ? $style.html(css.trim().replace(/\t/g, "").replace(/\r\n|\n\r|\n|\r/g, "\n").replace(/\n+/g, "\n")) : $style.attr("href", css);
				if ($styleDom.length) {
					$styleDom.replaceWith($style);
				} else {
					switch (position) {
						case "before": element.before($style); break;
						case "after": element.after($style); break;
						case "prepend": element.prepend($style); break;
						case "append": default: element.append($style); break;
					}
				}
				return true; // 始终返回 true 以让 bWaitOnce=true 的观察者在首次处理后断开，避免闭包/css 文本被永久持有导致内存泄漏
			}, true);
		},

		/**
		 * 十六进制颜色转 RGBA
		 * @author hmjz100
		 * @description 支持 4 位和 8 位十六进制格式，自动解析透明度通道
		 * @param {String} hex - 十六进制颜色值（如 `#09f` 或 `#0099ffaa` ）
		 * @returns {String} RGBA 格式字符串（如 `15, 170, 255, 0.67`）
		 */
		hexToRgba(hex) {
			// 去掉 # 号
			hex = hex.replace(/^#/, "");
			// 如果是四位十六进制颜色值，转换为八位
			if (hex.length === 4) {
				hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
			}
			// 解析 RGB 分量
			const r = parseInt(hex.substring(0, 2), 16);
			const g = parseInt(hex.substring(2, 4), 16);
			const b = parseInt(hex.substring(4, 6), 16);
			let a = "";
			// 如果是八位十六进制颜色值，解析 alpha 通道
			if (hex.length === 8) {
				a = parseInt(hex.substring(6, 8), 16) / 255; // 将 alpha 值转换为 0 到 1 之间的小数
				a = "," + a
			}
			// 返回 rgba 格式字符串
			return r + ", " + g + ", " + b + a;
		},

		/**
		 * RGBA 颜色转十六进制
		 * @author hmjz100
		 * @description 支持透明度转换，自动补全缩写格式
		 * @param {String} rgba - RGBA 格式颜色值（如 `rgba(15,170,255,0.67)`）
		 * @returns {String} 十六进制颜色值（如 `#09aaffaa`）
		 */
		rgbaToHex(rgba) {
			// 去掉前缀 "rgba" 或 "rgb" 并移除空格
			rgba = rgba.replace(/^(rgba?|RGBA?)\(/, "").replace(/\s+/g, "").replace(")", "");
			// 将颜色值分割为数组
			let [r, g, b, a] = rgba.split(",");
			// 将 RGB 转换为十六进制
			r = parseInt(r).toString(16).padStart(2, "0");
			g = parseInt(g).toString(16).padStart(2, "0");
			b = parseInt(b).toString(16).padStart(2, "0");
			// 如果存在 alpha 通道，处理透明度值
			if (a !== undefined) {
				// 将 alpha 转换为 0 到 255 的十六进制
				a = Math.round(parseFloat(a) * 255).toString(16).padStart(2, "0");
				return `#${r}${g}${b}${a}`;
			}
			// 如果没有 alpha 通道，返回标准六位的十六进制颜色
			return `#${r}${g}${b}`;
		},

		/**
		 * 自适应样式颜色替换器
		 * @author hmjz100
		 * @description 支持全局样式替换和资源路径修正，处理颜色渐变过渡效果等
		 * @param {String} cssText - 原始 CSS 内容
		 * @param {String} baseURI - 资源基础路径
		 * @param {"default"|"other"} type - 替换模式（默认模式包含过渡效果）
		 * @param {Array<[String, String]>} colorMap - 颜色映射表（旧颜色 → 新颜色）
		 * @returns {String} 处理后的 CSS 内容
		 */
		adaptiveStyleOverride(cssText, baseURI, type, colorMap) {
			if (!cssText) return "";
			if (baseURI) {
				// 替换相对路径资源为绝对路径
				cssText = cssText.replace(/url\s*\(\s*(['"]?)(.*?)\1\s*\)/g, (match, quote, url) => {
					if (url && !/^(data:|https?:|\/\/)/i.test(url)) {
						try {
							const absoluteURL = new URL(url, baseURI).href;
							return `url(${absoluteURL})`;
						} catch {
							return match;
						}
					}
					return match;
				});
			}
			// 处理默认颜色列表
			config.base.dom.themes.forEach(item => {
				const oldColor = item.color;
				cssText = cssText.replace(new RegExp(base.hexToRgba(oldColor), "ig"), base.hexToRgba(temp.color));
				cssText = cssText.replace(new RegExp(oldColor, "ig"), temp.color);
			});
			// 处理 colorMap
			if (type === "other") {
				colorMap.forEach(colorPair => {
					const oldColor = colorPair[0];
					const newColor = colorPair[1];
					// 跳过旧色与新色相同的条目，否则 replace 会反复注入 transition 导致无限循环
					if (!oldColor || oldColor.toLowerCase() === (newColor || "").toLowerCase()) return;
					// 生成旧颜色的三种形式：原样、全大写、全小写
					const variants = [
						oldColor,
						oldColor.toUpperCase(),
						oldColor.toLowerCase()
					];
					// 使用 Set 去重
					const uniqueVariants = [...new Set(variants)];
					uniqueVariants.forEach(variant => {
						const regex = new RegExp(variant, "g");
						cssText = cssText.replace(regex, newColor);
					});
				});
				return cssText;
			}
			if (colorMap) {
				colorMap.forEach(colorPair => {
					const oldColor = colorPair[0];
					const newColor = colorPair[1];
					// 跳过旧色与新色相同的条目，否则 regexWithBlock 会反复注入 transition:all.2s
					// 导致 wkfe_generated_css → addStyle → 新 ColorUI 标签 → 再处理 → 无限循环与内存爆炸
					if (!oldColor || oldColor.toLowerCase() === (newColor || "").toLowerCase()) return;
					// 生成三种形式
					const variants = [
						oldColor,
						oldColor.toUpperCase(),
						oldColor.toLowerCase()
					];
					const uniqueVariants = [...new Set(variants)];
					if (oldColor.includes("#")) {
						// 替换带属性块的情况（添加 transition）
						uniqueVariants.forEach(variant => {
							const regexWithBlock = new RegExp(variant + "(.*?)}", "gi");
							cssText = cssText.replace(regexWithBlock, newColor + "$1; transition:all.2s}");
						});
						// 最后再统一替换剩下的
						uniqueVariants.forEach(variant => {
							cssText = cssText.replace(new RegExp(variant, "gi"), newColor);
						});
					} else {
						// 普通字符串替换
						uniqueVariants.forEach(variant => {
							cssText = cssText.replace(new RegExp(variant, "gi"), newColor);
						});
					}
				});
			}
			return cssText;
		},

		/**
		 * 自适应全局主题颜色修改器
		 * @author hmjz100
		 * @description 自动遍历并替换 `页面所有样式表` `SVG 元素` 的颜色值
		 * @param {Array<[String, String]>} colorMap - 颜色映射表
		 * @param {"default"|"other"} type - 替换模式
		 */
		adaptiveThemeOverride(colorMap, type) {
			if (!colorMap || colorMap.length === 0) return;

			// 处理动态生成的 CSS
			base.waitForKeyElements(`[${mount}^="${mount}-ColorUI-"], [id^="${mount}-ColorUI-"]`, (tag) => {
				const text = tag.text();
				const newCss = base.adaptiveStyleOverride(text, "", type, colorMap);
				if (text !== newCss) base.addStyle(tag.attr(mount) || tag.attr("id"), "style", newCss, tag[0]);
				return true;
			}, true, null, "wkfe_generated_css");

			// 普通元素行内样式
			base.waitForKeyElements(`[style]:not([${mount}^="${mount}-"],[class*="listener-"])`, ($el) => {
				const el = $el[0];
				if ($el.parent(`[class*="pl-"]`).length || el.getAttribute("data-pl-colored") === temp.color) return false;

				const style = el.getAttribute("style");
				if (style && !style.includes("data:image/svg+xml")) {
					const newStyle = base.adaptiveStyleOverride(style, "", type, colorMap);
					if (style !== newStyle) el.setAttribute("style", newStyle);
					el.setAttribute("data-pl-colored", temp.color);
				}
				return false;
			}, false, null, "wkfe_inline_style");

			// 外部样式处理
			if (!temp.colored) {
				let styleCount = 0;
				// Link 标签
				base.waitForKeyElements(`link[rel="stylesheet"]`, ($tag) => {
					const href = $tag.attr("href");
					if (!href) return;
					// 若 fetch 期间主题色已变更，则放弃本次结果，避免写入过时色覆盖新主题
					const expectedColor = temp.color;
					fetch(new URL(href, location.href).href).then(r => r.text()).then(text => {
						if (temp.color !== expectedColor) return;
						const id = `${mount}-ColorUI-` + href.replace(/[^\w]/g, "_");
						base.addStyle(id, "style", base.adaptiveStyleOverride(text, href, type, colorMap), $tag[0], "after");
					});
					return true;
				}, true, null, "wkfe_link_once");

				// Style 标签
				base.waitForKeyElements(`style:not([${mount}^="${mount}-"],[id^="swal-pub"],[class^="darkreader"])`, ($tag) => {
					const text = $tag.html();
					// 同时检查 raw-css 与 raw-color，确保主题色变更后会重新处理该 style 标签
					if ($tag.data("raw-css") === text && $tag.data("raw-color") === temp.color) return;
					$tag.data("raw-css", text);
					$tag.data("raw-color", temp.color);

					const css = base.adaptiveStyleOverride(text, "", type, colorMap);
					if (css !== text) {
						// 清理此前在当前 style 标签上挂载的 ColorUI 样式，避免 SPA 重建后残留导致内存泄漏
						const prevId = $tag.data("color-ui-id");
						if (prevId) {
							$($tag[0].parentNode).children(`[${mount}="${prevId}"]`).remove();
						}
						const id = $tag.attr(mount) || $tag.data("color-ui-id") || `${mount}-ColorUI-${styleCount++}`;
						$tag.data("color-ui-id", id);
						base.addStyle(id, "style", css, $tag[0], "after");
					}
				}, false, null, "wkfe_style_persistent");

				temp.colored = true;
			}

			const utils = {
				// 颜色替换
				replace: (val) => (val && val !== "none" && !val.startsWith("url")) ? base.adaptiveStyleOverride(val, "", type, colorMap) : val,

				// 统一处理 DataURL
				processDataUrl: (dataUrl) => {
					const isBase64 = dataUrl.includes(";base64,");
					const parts = dataUrl.split(isBase64 ? ";base64," : ",");
					if (parts.length < 2) return dataUrl;

					const raw = isBase64 ? base.decodeBase(parts[1]) : decodeURIComponent(parts[1].replace(/\\/g, ""));
					const newSvg = raw.replace(/(fill|stroke|stop-color)\s*=\s*["']([^"']+)["']/g, (m, attr, val) => {
						const newVal = utils.replace(val);
						return newVal !== val ? `${attr}="${newVal}"` : m;
					});
					return isBase64 ? `${parts[0]};base64,${base.encodeBase(newSvg)}` : `${parts[0]},${encodeURIComponent(newSvg)}`;
				}
			};

			// 处理原生 SVG 标签
			base.waitForKeyElements("svg:not(.pl-icon, [data-pl-colored])", ($svg) => {
				const el = $svg[0];
				if (el.getAttribute("data-pl-colored") === temp.color) return false;

				const targets = "path, circle, rect, ellipse, line, polyline, polygon, stop, use";
				const attrs = ["fill", "stroke", "stop-color"];

				$svg.find(targets).each((_, sub) => {
					attrs.forEach(attr => {
						const val = sub.getAttribute(attr);
						if (val) {
							const newVal = utils.replace(val);
							if (newVal !== val) sub.setAttribute(attr, newVal);
						}
					});
				});

				el.setAttribute("data-pl-colored", temp.color);
				return false;
			}, false, null, "wkfe_svg_dom");

			// 处理 DataURL SVG
			base.waitForKeyElements(`img[src*="data:image/svg+xml"], [style*="data:image/svg+xml"]`, ($el) => {
				const el = $el[0];
				if (el.getAttribute("data-pl-colored") === temp.color) return false;

				try {
					if (el.tagName === "IMG") {
						const src = el.getAttribute("src");
						const newSrc = utils.processDataUrl(src);
						if (src !== newSrc) el.setAttribute("src", newSrc);
					} else {
						const style = el.getAttribute("style");
						const newStyle = style.replace(/url\((['"]?)(data:image\/svg\+xml[^"']+)['"]?\)/g, (match, quote, data) => {
							return `url(${quote}${utils.processDataUrl(data)}${quote})`;
						});
						if (style !== newStyle) el.setAttribute("style", newStyle);
					}
					el.setAttribute("data-pl-colored", temp.color);
				} catch { }
				return false;
			}, false, null, "wkfe_svg_data");
		},
};
