export default {
		/**
		 * 将对象转换为 URL 编码字符串
		 * @author 油小猴
		 * @description 递归处理嵌套数组，自动进行 URI 编码
		 * @param {Object} obj - 待转换的键值对对象
		 * @returns {String} URL 编码格式字符串（如`key1=value1&key2=value2`）
		 */
		stringify(obj) {
			let str = "";
			for (const key in obj) {
				if (obj.hasOwnProperty(key)) {
					const value = obj[key];
					if (Array.isArray(value)) {
						for (let i = 0; i < value.length; i++) {
							str += encodeURIComponent(key) + "=" + encodeURIComponent(value[i]) + "&";
						}
					} else {
						str += encodeURIComponent(key) + "=" + encodeURIComponent(value) + "&";
					}
				}
			}
			return str.slice(0, -1); // 去掉末尾的 "&"
		},


		/**
		 * 将任意对象转换为字符串
		 * @author hmjz100
		 * @description 能够处理各种类型，返回可读字符串
		 * @param {Object} obj - 待转换的值
		 * @returns {String} 字符串表示
		 */
		toString(value) {
			const seen = new WeakSet();
			const type = base.isType(value);

			if (type === "string") return value;
			if (type === "null" || type === "undefined") return String(value);
			if (type === "symbol" || type === "bigint") return String(value);
			if (type === "error") return `${value.name}: ${value.message}\n${value.stack || ""}`.trim();

			try {
				return JSON.stringify(value, (key, val) => {
					const t = base.isType(val);

					switch (t) {
						case "undefined": return "[undefined]";
						case "bigint": return `${val}n`;
						case "symbol": return String(val);
						case "function": return `[Function${val.name ? `: ${val.name}` : ""}]`;
						case "date": return isNaN(val) ? "Invalid Date" : val.toISOString();
						case "regexp": return String(val);
						case "map": return { "[Map]": [...val] };
						case "set": return { "[Set]": [...val] };
						case "error": return {
							name: val.name,
							message: val.message,
							stack: val.stack,
							cause: val.cause
						};
						case "arraybuffer": return [...new Uint8Array(val)];
						case "dataview": return [...new Uint8Array(val.buffer, val.byteOffset, val.byteLength)];
					}

					if (val && typeof val === "object") {
						if (seen.has(val)) return "[Circular]";
						seen.add(val);
					}

					return val;
				}, 2);
			} catch (e) {
				try { return String(value); }
				catch { return "[Unprintable]"; }
			}
		},
};
