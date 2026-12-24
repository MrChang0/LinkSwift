export default {
		/**
		 * 迁移旧版本配置
		 * @author hmjz100
		 * @description 将项目的旧版配置迁移到新版配置
		 */
		initConfigMigration(latest) {
			try {
				const setDeep = (obj, path, value) => {
					let current = obj;
					for (let i = 0; i < path.length - 1; i++) {
						const key = path[i];
						const nextKey = path[i + 1];
						if (!(key in current) || current[key] === null || typeof current[key] !== 'object') {
							// 根据下一个键是否为数字或数字字符串决定创建数组还是对象
							const isNextArrayIndex = typeof nextKey === "number" || /^\d+$/.test(nextKey);
							current[key] = isNextArrayIndex ? [] : {};
						}
						current = current[key];
					}
					current[path[path.length - 1]] = value;
				}
				if (latest === 1) {
					const mapping = {
						"setting_rpc_domain": ["setting_aria2_rpc", 0, "domain"],
						"setting_rpc_port": ["setting_aria2_rpc", 0, "port"],
						"setting_rpc_path": ["setting_aria2_rpc", 0, "path"],
						"setting_rpc_token": ["setting_aria2_rpc", 0, "token"],
						"setting_rpc_dir": ["setting_aria2_rpc", 0, "dir"],
						"setting_terminal_type": ["setting_curl_terminal"],
						"setting_init_code": ["setting_init", "code"],
						"setting_init_license": ["setting_init", "license"],
						"setting_init_version": ["setting_init", "version"],
						"setting_theme_color": ["setting_ui_theme", "color"],
						"setting_theme_baidu": ["setting_ui_theme", "custom", "$baidu"],
						"setting_theme_ali": ["setting_ui_theme", "custom", "$aliyun"],
						"setting_theme_mcloud": ["setting_ui_theme", "custom", "$mcloud"],
						"setting_theme_tcloud": ["setting_ui_theme", "custom", "$tcloud"],
						"setting_theme_xunlei": ["setting_ui_theme", "custom", "$xunlei"],
						"setting_theme_quark": ["setting_ui_theme", "custom", "$quark"],
						"setting_theme_uc": ["setting_ui_theme", "custom", "$uc"],
						"setting_theme_123": ["setting_ui_theme", "custom", "$123pan"]
					};

					// 用于缓存顶层对象的修改，减少 base.setValue 调用频率
					const cache = {};
					for (const oldKey in mapping) {
						let val = base.getValue(oldKey);
						if (val === undefined || val === null) continue;

						// 规范化布尔值
						if (val === "no") val = false;
						else if (val === "yes") val = true;

						const path = mapping[oldKey];
						const rootKey = path[0];

						// 初始化缓存中的根对象
						if (!cache[rootKey]) {
							cache[rootKey] = base.getValue(rootKey) || (typeof path[1] === 'number' || /^\d+$/.test(path[1]) ? [] : {});
						}

						if (path.length === 1) {
							cache[rootKey] = val;
						} else {
							// 使用优化后的路径设置工具
							setDeep(cache, path, val);
						}

						base.delValue(oldKey);
					}

					// 批量保存修改后的新配置项
					for (const rootKey in cache) {
						base.setValue(rootKey, cache[rootKey]);
					}
				}
			} catch (e) {
				base.console.error("【LinkSwift】配置迁移失败:", e);
			}
		},

		_idmHotUpdate() {
			const rawValue = base.getValue("setting_idm_rpc");
			const valueType = this.isType(rawValue);
			if (valueType === "array") {
				const defaultItem = rawValue.find(item => item.default === true);
				if (defaultItem) base.setValue("setting_idm_rpc", defaultItem.id);
			} else if (valueType === "string" && rawValue.trim().startsWith("[")) {
				try {
					const parsed = JSON.parse(rawValue);
					if (Array.isArray(parsed)) {
						const defaultItem = parsed.find(item => item.default === true);
						if (defaultItem) base.setValue("setting_idm_rpc", defaultItem.id);
					}
				} catch { }
			}
		},

		/**
		 * 初始化默认配置
		 * @author 油小猴
		 * @author hmjz100
		 * @description 创建基础配置、主题设置等存储项（仅当不存在时）
		 */
		initDefaultConfig() {
			if (base.getValue("setting_config_version") !== "1") this.initConfigMigration(1);
			this._idmHotUpdate();

			// 默认值
			const defaults = [
				{
					name: "setting_idm_rpc",
					value: "1"
				},
				{
					name: "setting_aria2_rpc",
					value: [
						{
							domain: "http://localhost",
							port: "16800",
							path: "/jsonrpc",
							token: "",
							dir: "",
							default: true
						}
					]
				},
				{
					name: "setting_mdm_rpc",
					value: [
						{
							domain: "http://127.0.0.1",
							port: "6800",
							path: "/jsonrpc",
							token: "",
							dir: "",
							connections: "",
							default: true
						}
					]
				},
				{
					name: "setting_bitcomet_rpc",
					value: [
						{
							domain: "http://localhost",
							port: "8080",
							path: "/panel/task_add_httpftp_result",
							authName: "",
							authPass: "",
							dir: "",
							default: true
						}
					]
				},
				{
					name: "setting_abdm_rpc",
					value: [
						{
							domain: "http://localhost",
							port: "15151",
							key: "",
							dir: "",
							default: true
						}
					]
				},
				{
					name: "setting_curl_terminal",
					value: "wc"
				},
				{
					name: "setting_init",
					value: { code: "", license: "", version: "" }
				},
				{
					name: "setting_ui_theme",
					value: {
						color: "#574AB8",
						custom: {
							$baidu: true,
							$aliyun: true,
							$mcloud: true,
							$tcloud: true,
							$xunlei: true,
							$guangya: true,
							$quark: true,
							$uc: true,
							$123pan: true
						}
					}
				},
				{
					name: "setting_config_version",
					value: "1"
				}
			];

			/**
			 * 递归补充缺失字段
			 * @param {any} target 当前用户配置
			 * @param {any} source 默认配置模板
			 */
			const mergeDefaults = (target, source) => {
				// 类型不一致或 target 不存在，直接取默认值
				if (target === null || target === undefined || typeof target !== typeof source) {
					return this.clone(source);
				}

				// 处理数组：LinkSwift 的 RPC 配置多为对象数组
				if (Array.isArray(source)) {
					if (!Array.isArray(target)) return this.clone(source);

					const template = source[0];
					const result = target.map(item => mergeDefaults(item, template));

					// 补齐数组至少有一个默认激活项的逻辑
					if (template && 'default' in template && !result.some(i => i.default === true) && result.length > 0) {
						result[0].default = true;
					}
					return result;
				}

				// 处理对象
				if (typeof source === 'object' && source !== null) {
					const result = { ...target };
					for (const key in source) {
						// 跳过业务上不需要自动覆盖的敏感/私有字段
						const skipKeys = ["token", "dir", "authName", "authPass"];
						if (skipKeys.includes(key) && target[key] !== undefined) continue;

						// 特殊逻辑：不强制覆盖 default 字段（除非 target 没有）
						if (key === "default" && target[key] !== undefined) continue;

						result[key] = mergeDefaults(target[key], source[key]);
					}
					return result;
				}

				return target; // 基本类型直接返回原值
			};

			defaults.forEach(({ name, value }) => {
				const current = base.getValue(name);
				const isInvalid = current === null || current === undefined || (Array.isArray(current) && current.length === 0);

				const finalConfig = isInvalid ? this.clone(value) : mergeDefaults(current, value);
				base.setValue(name, finalConfig);
			});
		},
};
