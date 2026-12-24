export default {
		/**
		 * 重置请求相关数据
		 * @author 油小猴
		 * @description 中止所有进行中的请求，清除进度记录和定时器
		 */
		_resetAllData(keepFiles = false) {
			if (!keepFiles) temp.files = [];
			if (Object.keys(temp.request).length > 0) Object.keys(temp.request).forEach(key => {
				(temp.request[key]).abort();
			});
			temp.request = {};
			temp.downing = {};
		},

		/**
		 * 重置请求相关数据
		 * @author 油小猴
		 * @description 中止指定的进行中的请求，清除进度记录和定时器
		 */
		_resetData(i) {
			temp.request[i] && temp.request[i].abort();
			delete temp.downing[i];
		},
};
