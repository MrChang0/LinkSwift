	/**
	 * SweetAlert2 的 Toast 指示框基础配置
	 * @author 油小猴
	 * @author hmjz100
	 * @description 创建一个全局通用的 Toast 指示框实例，支持自动关闭、鼠标悬停暂停、右上角弹出等特性。
	 *
	 * @type{Sweetalert2.Toast}
	 */
	const toast = Swal.mixin({
		toast: true,
		position: "top-end",
		showConfirmButton: false,
		timer: 5000,
		timerProgressBar: true,
		showCloseButton: true,
		didOpen(toast) {
			toast.addEventListener("mouseenter", () => {
				Swal.stopTimer();
			});
			toast.addEventListener("mouseleave", () => {
				Swal.resumeTimer();
			});
		}
	});

	/**
	 * 消息提示工具类
	 * @author 油小猴
	 * @description 提供统一的提示信息展示方法，基于 SweetAlert2 的 Toast 实现；
	 * 包含 success / error / warning / info / question 等类型。
	 */
	const message = {
		success(text) {
			toast.fire({ title: text, icon: "success" });
		},
		error(text) {
			toast.fire({ title: text, icon: "error" });
		},
		warning(text) {
			toast.fire({ title: text, icon: "warning" });
		},
		info(text) {
			toast.fire({ title: text, icon: "info" });
		},
		question(text) {
			toast.fire({ title: text, icon: "question" });
		}
	};
