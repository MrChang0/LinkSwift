export default {
		/**
		 * 延时执行
		 * @author 油小猴
		 * @description 仅可于 `async` 函数中执行，否则无法倒计时。
		 * @param {Number} time - 等待时间（毫秒）
		 * @returns {Promise<void>} 延时完成的 `Promise`
		 */
		sleep(time) {
			return new Promise(resolve => setTimeout(resolve, time));
		},

		/**
		 * 判断版本号新旧
		 * @author hmjz100
		 * @description 该函数将版本号按 `.` 分割为数字数组，逐段比较大小。
		 * 若某段 a 的数字大于 b，则 a 更新；
		 * 若所有段均相等，则版本相等（返回 false）。
		 * @param {String} a - 待比较的版本号
		 * @param {String} b - 基准版本号（如 "1.0.9.7"）
		 * @returns {Boolean} - 若 a 比 b 更新，返回 true；否则返回 false
		 */
		isNewerVersion(a, b) {
			const partsA = a.split(".").map(Number);
			const partsB = b.split(".").map(Number);
			const maxLength = Math.max(partsA.length, partsB.length);
			for (let i = 0; i < maxLength; i++) {
				const numA = partsA[i] || 0;
				const numB = partsB[i] || 0;
				if (numA > numB) return true;
				if (numA < numB) return false;
			}
			return false;
		},

		/**
		 * 提取版本号主版本
		 * @author 油小猴
		 * @param {String} version - 完整版本号（如 `1.2.3`）
		 * @returns {String|null} 主版本号（如 `1`）或 `null`（格式错误时）
		 */
		getMajorVersion(version) {
			const [major] = (version || "").split(".");
			return /^\d+$/.test(major) ? major : null;
		},

		/**
		 * 查找 React 组件实例
		 * @author 油小猴
		 * @description 支持 Fiber 架构遍历，可指定向上查找层级
		 * @param {HTMLElement} dom - 起始 DOM 元素
		 * @param {Number} [traverseUp=0] - 向上遍历层级
		 * @returns {Object|null} React 组件实例或 `null`
		 */
		findReact(dom, traverseUp = 0) {
			const key = Object.keys(dom).find(key => {
				return key.startsWith("__reactFiber$")
					|| key.startsWith("__reactInternalInstance$");
			});
			const domFiber = dom[key];
			if (domFiber == null) return null;
			if (domFiber._currentElement) {
				let compFiber = domFiber._currentElement._owner;
				for (let i = 0; i < traverseUp; i++) {
					compFiber = compFiber._currentElement._owner;
				}
				return compFiber._instance;
			}
			const GetCompFiber = fiber => {
				let parentFiber = fiber.return;
				while (base.isType(parentFiber.type) == "string") {
					parentFiber = parentFiber.return;
				}
				return parentFiber;
			};
			let compFiber = GetCompFiber(domFiber);
			for (let i = 0; i < traverseUp; i++) {
				compFiber = GetCompFiber(compFiber);
			}
			return compFiber.stateNode || compFiber;
		},

		/**
		 * 查找 React 组件实例
		 * @author hmjz100
		 * @description 从指定根元素出发，收集所有 Vue 组件实例，支持 Vue3 / Vue2
		 * @param {HTMLElement} rootElement - 起始 DOM 元素
		 * @returns {Object[]} Vue 组件实例数组
		 */
		getVueComponents(rootElement) {
			if (!rootElement) return [];

			// ---------- Vue 3 ----------
			const vueAppHost = rootElement.__vue_app__
				? rootElement
				: rootElement.querySelector?.('[data-v-app]');
			const app = vueAppHost?.__vue_app__;
			if (app) {
				const rootVNode = app._container?._vnode || app._vnode;
				const rootComponent = rootVNode?.component || app._instance;
				const out = [];
				const seen = new Set();
				const walk = (vnode) => {
					if (!vnode || typeof vnode !== 'object' || seen.has(vnode)) return;
					seen.add(vnode);
					if (vnode.component) {
						out.push(vnode.component);
						walk(vnode.component.subTree);
					}
					if (Array.isArray(vnode.children)) vnode.children.forEach(walk);
					if (vnode.suspense) walk(vnode.suspense);
					if (Array.isArray(vnode.dynamicChildren)) vnode.dynamicChildren.forEach(walk);
				};
				if (rootComponent) {
					out.push(rootComponent);
					walk(rootComponent.subTree);
				} else if (rootVNode) {
					walk(rootVNode);
				}
				return out;
			}

			// ---------- Vue 2 ----------
			const rootVm = rootElement.__vue__;
			if (rootVm) {
				const out = [];
				const walk = (vm) => {
					if (!vm) return;
					out.push(vm);
					(vm.$children || []).forEach(walk);
				};
				walk(rootVm);
				return out;
			}

			return [];
		},

		/**
		 * 查找 React 组件实例
		 * @author hmjz100
		 * @description 查找指定 Vue 组件实例，按组件名匹配
		 * @param {String|String[]} names - 组件名，支持传入 'Foo' 或 ['Foo', 'Bar']
		 * @param {HTMLElement} rootElement - 起始 DOM 元素
		 * @param {Boolean} multiple - 是否返回多个匹配，否则仅会返回第一个匹配到的组件
		 * @returns {Object[]} Vue 组件实例数组
		 */
		findVueComponent(names, rootElement, multiple = false) {
			const matched = this.getVueComponents(rootElement).filter((c) => {
				const type = c.type;
				const name =
					(type && (type.name || type.__name)) ||
					(c.$options && c.$options.name) ||
					'';
				return Array.isArray(names) ? names.includes(name) : name === names;
			});
			return multiple ? matched : matched[0];
		},

		/**
		 * 深拷贝
		 * @author hmjz100
		 * @description 完全复制某个东西
		 */
		clone(value) {
			try {
				if (this.isType(structuredClone) === "function") return structuredClone(value);
			} catch {
				if (value === null || value === undefined) return value;
				if (typeof value !== 'object') return value;
				if (value instanceof Date) return new Date(value);
				if (value instanceof RegExp) return new RegExp(value);
				if (Array.isArray(value)) return value.map(item => base.clone(item));
				const result = {};
				for (const key in value) {
					if (Object.prototype.hasOwnProperty.call(value, key)) result[key] = base.clone(value[key]);
				}
				return result;
			}
		},
};
