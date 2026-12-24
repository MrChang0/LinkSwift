export default {
		/**
		 * 创建基础样式
		 * @author 油小猴
		 * @author hmjz100
		 * @description 为组件添加默认的公共样式，包括浅色和深色模式适配样式。
		 */
		addPanLinkerStyle() {
			temp.color = base.getValue("setting_ui_theme").color;
			// 主题色变更时，重置 colored 标志，以便 adaptiveThemeOverride 中的 link/style 观察者
			// 能以新的 colorMap 重建，避免持有旧 colorMap 闭包与 temp.color 不一致导致的反馈循环与内存泄漏
			temp.colored = false;
			if ("beautifyPage" in temp.main) temp.main.beautifyPage();
			base.addStyle("swal-pub-style", "style", `@media (prefers-color-scheme:light){${GM_getResourceText("SwalLigt")}}`);
			base.addStyle("swal-pub-dark-style", "style", `@media (prefers-color-scheme:dark){${GM_getResourceText("SwalDark").replace(/#19191a/, "#222226")}}`);
			base.addStyle("swal-pub-custom-style", "style", `
.swal2-container > *{vertical-align:baseline;line-height:normal}
.swal2-styled{transition:all.2s}
.swal2-loader{display:none;align-items:center;justify-content:center;width:2.2em;height:2.2em;margin:0 1.875em;-webkit-animation:swal2-rotate-loading 1.5s linear 0s infinite normal;animation:swal2-rotate-loading 1.5s linear 0s infinite normal;border-width:.25em;border-style:solid;border-radius:100%;border-color:${temp.color} transparent }
.swal2-timer-progress-bar-container{position:absolute;right:0;bottom:0;left:0;grid-column:auto;overflow:hidden;border-bottom-right-radius:5px;border-bottom-left-radius:5px}
.swal2-timer-progress-bar{width:100%;height:.25em;border:1px #ffffff33 solid;border-radius:50px;background:var(--pl-c) }
.swal2-progress-steps .swal2-progress-step{z-index:20;flex-shrink:0;width:2em;height:2em;border-radius:2em;background:var(--pl-c);color:#FFF;line-height:2em;text-align:center}
.swal2-progress-steps .swal2-progress-step.swal2-active-progress-step{background:var(--pl-c) }
.swal2-progress-steps .swal2-progress-step-line{z-index:10;flex-shrink:0;width:2.5em;height:.4em;margin:0 -1px;background:var(--pl-c)}
.swal2-html-container{padding:1em 1.6em 0.3em;margin:0}
.swal2-close,div:where(.swal2-container) button:where(.swal2-close){font-family:inherit;line-height:0;position:absolute;top:10px;right:10px;border-radius:50em;transition:all.2s}
.swal2-close:hover,div:where(.swal2-container) button:where(.swal2-close):hover{color:#fff;background-color:${temp.color};font-size:60px;}
.swal2-popup.swal2-toast .swal2-close,div:where(.swal2-container) .swal2-toast button:where(.swal2-close){background-color:transparent;font-size:2em}

.swal2-popup,div:where(.swal2-container) div:where(.swal2-popup){overflow:hidden}
@media (prefers-color-scheme:light){
	.swal2-popup,div:where(.swal2-container) div:where(.swal2-popup){color:#1D1D1F;background:#F5F5F7}
	.swal2-footer,div:where(.swal2-container) .swal2-footer{color:#0000008F}
}
@media (prefers-color-scheme:dark){
	.swal2-popup,div:where(.swal2-container) div:where(.swal2-popup){color:#F5F5F7;background:#1D1D1F}
	.swal2-footer,div:where(.swal2-container) .swal2-footer{color:#FFFFFFEB}
}

div:where(.swal2-container) img:where(.swal2-banner) {max-width:100%;width:100%;margin:0!important;cursor:initial}

div:where(.swal2-container) button,
div:where(.swal2-container) input,
div:where(.swal2-container) keygen,
div:where(.swal2-container) optgroup,
div:where(.swal2-container) select,
div:where(.swal2-container) textarea {
	font-family: inherit;
	line-height: normal;
}

.swal2-styled{display:flex;justify-content:center;align-items:center;gap:5px}
.swal2-styled[style*="inline-block"]{display:inline-flex!important}
.swal2-styled.swal2-confirm,div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-confirm){background-color:${temp.color};color:#FFF}
.swal2-styled.swal2-confirm:focus,div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-confirm):focus{box-shadow:0 0 0 3px ${temp.color}80}
.swal2-styled.swal2-deny:focus,.swal2-close:focus,div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-deny):focus{box-shadow:0 0 0 3px #dc374180}
.swal2-styled.swal2-cancel:focus,div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-cancel):focus{box-shadow:0 0 0 3px #6e788180}

.swal2-styled.swal2-confirm,
.swal2-styled.swal2-deny,
.swal2-styled.swal2-cancel,
div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-confirm),
div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-deny),
div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-cancel)
{border-radius:50px}

div:where(.swal2-container) div:where(.swal2-actions):not(.swal2-loading) .swal2-styled:hover{opacity:0.7}
.swal2-backdrop-show,.swal2-noanimation,div:where(.swal2-container).swal2-backdrop-show, div:where(.swal2-container).swal2-noanimation{background:rgba(25,25,26,.75);transition:backdrop-filter.2s;backdrop-filter:blur(1px)}
body.swal2-toast-shown .swal2-container{backdrop-filter:none;width:auto;max-width:100%;word-break:break-all}
.swal2-popup.swal2-toast,div:where(.swal2-container) div:where(.swal2-toast){width:auto!important;grid-template-columns:1fr auto 1fr}
.swal2-popup,div:where(.swal2-container) div:where(.swal2-popup){padding-bottom:1em;border-radius:10px}
.swal2-title,div:where(.swal2-container) h2:where(.swal2-title){height:auto}
.swal2-html-container,div:where(.swal2-container) div:where(.swal2-html-container){padding:1.3em 1.3em 0.3em;margin:0}
.swal2-footer,div:where(.swal2-container) div:where(.swal2-footer){flex-direction:column;justify-content:center;align-items:center}
.swal2-footer p,div:where(.swal2-container) div:where(.swal2-footer) p{margin:0;padding:0}
.swal2-icon-content,div:where(.swal2-icon) .swal2-icon-content{font-family:unset;line-height:normal}
div:where(.swal2-icon) .swal2-icon-content {position:relative;top:-0.025em;font-variant-emoji:text!important}

.swal2-input, .swal2-file, swal2-select, .swal2-textarea,
div:where(.swal2-container) input:where(.swal2-input),
div:where(.swal2-container) input:where(.swal2-file),
div:where(.swal2-container) input:where(.swal2-select),
div:where(.swal2-container) textarea:where(.swal2-textarea)
{box-shadow:none}

.swal2-input:focus, .swal2-file:focus, .swal2-select:focus, .swal2-textarea:focus,
.swal2-input:focus-visible, .swal2-file:focus-visible, .swal2-select:focus-visible, .swal2-textarea:focus-visible,
div:where(.swal2-container) input:where(.swal2-input):focus,
div:where(.swal2-container) input:where(.swal2-input):focus-visible,
div:where(.swal2-container) input:where(.swal2-file):focus,
div:where(.swal2-container) input:where(.swal2-file):focus-visible,
div:where(.swal2-container) input:where(.swal2-select):focus,
div:where(.swal2-container) input:where(.swal2-select):focus-visible,
div:where(.swal2-container) textarea:where(.swal2-textarea):focus,
div:where(.swal2-container) textarea:where(.swal2-textarea):focus-visible
{outline:0;border:1px solid ${temp.color};box-shadow:0 0 0 3px ${temp.color}80}

.swal2-checkbox, .swal2-file, .swal2-input, .swal2-radio, .swal2-select, .swal2-textarea,
div:where(.swal2-container) input:where(.swal2-input), div:where(.swal2-container) input:where(.swal2-file), div:where(.swal2-container) textarea:where(.swal2-textarea), div:where(.swal2-container) select:where(.swal2-select), div:where(.swal2-container) div:where(.swal2-radio), div:where(.swal2-container) label:where(.swal2-checkbox)
{margin:1em 2em}

div:where(.swal2-container){font:500 24px/normal -apple-system,"PingFang SC",Helvetica Neue,Helvetica,STHeiTi,'Source Han Sans SC','Noto Sans CJK SC','HanHei SC','方正兰亭黑_GB18030','方正兰亭黑_GBK',ui-sans-serif,sans-serif,system-ui,'Apple Color Emoji','Segoe UI Emoji','Segoe UI Symbol','Noto Color Emoji',emoji}

div:where(.swal2-container) button > span {position:relative;top:-0.025em}
html:has(.swal2-container), html.swal2-shown, body:has(.swal2-container), body.swal2-shown {font-size: unset!important}`);
			base.addStyle(`${mount}-main-style`, "style", `
:root {
	--pl-c: ${temp.color};
	--pl-c: ${temp.color};
	--pl-c-0d: ${temp.color}0d;
	--pl-c-15: ${temp.color}15;
	--pl-c-1f: ${temp.color}1f;
	--pl-c-30: ${temp.color}30;
	--pl-c-33: ${temp.color}33;
	--pl-c-80: ${temp.color}80;
	--pl-c-90: ${temp.color}90;
	--pl-c-b0: ${temp.color}b0;
	--pl-c-d0: ${temp.color}d0;
}

body.swal2-shown:not(.swal2-no-backdrop, .swal2-toast-shown) ::-webkit-scrollbar {
	width: .6em;
	height: .6em
}

body.swal2-shown:not(.swal2-no-backdrop, .swal2-toast-shown) ::-webkit-scrollbar-track {
	background: #FFF !important;
	border-radius: 10px
}

body.swal2-shown:not(.swal2-no-backdrop, .swal2-toast-shown) ::-webkit-scrollbar-thumb {
	background-color: var(--pl-c-90) !important;
	border-radius: 10px !important;
	transition: background-color .2s;
	will-change: background-color
}

body.swal2-shown:not(.swal2-no-backdrop, .swal2-toast-shown) ::-webkit-scrollbar-thumb:hover {
	background-color: var(--pl-c-d0) !important
}

@media (prefers-color-scheme:dark) {
	body.swal2-shown:not(.swal2-no-backdrop, .swal2-toast-shown) ::-webkit-scrollbar-track {
		background: #606266 !important
	}
}

.pl-popup {
	min-width: 70%;
	max-width: 95%;
	font-size: 12px
}

.pl-header {
	display: flex;
	align-items: flex-start;
	margin: 0 0 10px;
	padding: 0 0 5px;
	border-bottom: 1px solid #eee
}

.pl-title {
	font-size: 18px;
	white-space: nowrap;
	text-overflow: ellipsis
}

.pl-content {
	padding: 0;
	font-size: 12px
}

.pl-footer {
	display: block;
	text-align: center;
	font-size: 15px
}

.pl-icon {
	display: inline;
	align-self: center;
	align-items: center;

	width: 15px;
	height: 15px;
	font-size: 18px;
	vertical-align: 0;
	flex-shrink: 0;

	fill: currentColor;
	overflow: hidden
}

.pl-a .pl-icon {
	display: inline-flex;
	vertical-align: baseline;
}

.pl-a {
	display: inline;
	position: relative;
	overflow: hidden;
	vertical-align: baseline;
	border-bottom: 2px solid var(--pl-c);
	color: var(--pl-c);
	text-decoration: none !important;
	transition: color .3s, opacity .3s;
	will-change: color, opacity
}

.pl-a::before {
	content: "";
	position: absolute;
	z-index: -1;
	left: 0;
	bottom: 0;
	width: 100%;
	height: 100%;
	background-color: var(--pl-c);
	transform: scaleY(0);
	transform-origin: bottom center;
	transition: transform .15s, opacity .3s;
	will-change: transform
}

.pl-a:hover,
.pl-a:focus {
	color: #FFF
}

.pl-a:hover::before,
.pl-a:focus::before {
	transform: scaleY(1)
}

.pl-a:active {
	opacity: 0.8;
	color: #FFF
}

/* 独立组件 - 下载列表 */
.${mount}.main {
	display: flex;
	flex-direction: column;
	gap: 8px;
	min-height: 50px;
	max-height: calc(100vh - 300px);
	padding: 8px 6px;
	overflow: auto;
	background: var(--pl-c-15);
	border-radius: 10px
}
.${mount}.main > .item {
	width: max-content;
	min-width: 100%;
	flex-shrink: 0;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	gap: 10px;
	padding: 5px;
	background: var(--pl-c-30);
	border-radius: 8px
}
.${mount}.main > .item > .name {
	flex: 0 0 150px;
	min-width: 100px;
	overflow: hidden;
	text-align: left;
	white-space: nowrap;
	text-overflow: ellipsis;
	cursor: default
}
.${mount}.main > .item > .name > * {
	overflow: hidden;
	text-align: left;
	white-space: nowrap;
	text-overflow: ellipsis
}
.${mount}.main > .item > .link {
	flex: 1;
	cursor: pointer
}
.${mount}.main > .item > a.link {
	overflow: hidden;
	text-align: left;
	white-space: nowrap;
	text-overflow: ellipsis;
	color: var(--pl-c);
	transition: color .15s;
	will-change: color
}
.${mount}.main > .item > a.link:hover {
	color: #FFF
}
.${mount}.main > .item > .message {
	display: flex;
	flex: 1;
	justify-content: space-between
}
.${mount}.main > .item > .downing {
	display: flex;
	flex: 1;
	min-width: 200px;
	align-items: center;
	gap: 10px
}
.${mount}.extra {
	display: flex;
	align-items: center;
	gap: 10px;
	overflow: auto;
	background-color: var(--pl-c-15);
	border-radius: 10px
}
.${mount}.extra:has(>*) {
	margin-top: 1.25em;
	padding: 8px 6px
}
.${mount}.extra>.${mount}.btn[action="all"]:not([type*="idm"],[type*="bitcomet"]),
.${mount}.extra>.${mount}.btn[action="copy"][type*="curl"],
.${mount}.extra>.${mount}.btn[action="copy"][type*="bitcomet"] {
	flex: 1
}
.${mount}.extra:not(:has(>.${mount}.btn[action="all"], >.${mount}.btn[action="copy"][type*="curl"], >.${mount}.btn[action="copy"][type*="bitcomet"]))>* {
	flex: 1
}

/* 独立组件 - 进度条 */
.${mount}.progress-bar {
	display: flex;
	flex: 1;
	min-width: 120px;
	position: relative;
	height: 33px;
	overflow: hidden;
	border-radius: 50px;
	background-color: #ebebeb;
	color: #333
}
@media (prefers-color-scheme:dark) {
	.${mount}.progress-bar {
		background-color: #808080;
		color: #FFF
	}
}
.${mount}.progress-bar > .foreground,
.${mount}.progress-bar > .background {
	display: flex;
	position: absolute;
	top: 0;
	left: 0;
	align-items: center;
	justify-content: space-around;
	height: 100%;
	width: var(--width, 0);
	transition: width .4s linear;
	will-change: width
}
.${mount}.progress-bar > .foreground {
	z-index: 2;
	overflow: hidden;
	border-radius: 50px;
	background-color: var(--pl-c);
	background-image: linear-gradient(45deg,hsla(0,0%,100%,.15) 25%,transparent 0,transparent 50%,hsla(0,0%,100%,.15) 0,hsla(0,0%,100%,.15) 75%,transparent 0,transparent);
	background-size: 3vh 3vh;
	-webkit-animation: 1s linear reverse infinite progress-bar-stripes;
	animation: 1s linear reverse infinite progress-bar-stripes;
	color: #FFF
}
.${mount}.progress-bar > .background {
	z-index: 1;
	overflow: visible;
	background-color: transparent
}
@-webkit-keyframes progress-bar-stripes {
	from { background-position: 3vh 0 }
	to { background-position: 0 0 }
}
@keyframes progress-bar-stripes {
	from { background-position: 3vh 0 }
	to { background-position: 0 0 }
}
.${mount}.progress-bar > .foreground > .text,
.${mount}.progress-bar > .background > .text {
	padding: 0 13px;
	font-size: 12px;
	font-weight: 500;
	line-height: 1;
	white-space: nowrap
}

/* 独立组件 - 按钮 */
.${mount}.btn {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 5px;
	padding: 0.3125em 0.55em;
	border: 0;
	border-radius: 50px;
	outline: none;
	background: var(--pl-c);
	color: #FFF !important;
	font-size: 1.125em;
	white-space: nowrap;
	word-break: keep-all;
	cursor: pointer;
	transition: opacity .2s, box-shadow .2s;
	will-change: opacity, box-shadow
}
.${mount}.btn.mini { font-size: 12px; padding: 0.625em 1.1em }
.${mount}.btn:hover { opacity: 0.8 }
.${mount}.btn:focus { box-shadow: 0 0 0 3px var(--pl-c-80) }
.${mount}.btn.success { background: #55af28 }
.${mount}.btn.success:focus { box-shadow: 0 0 0 3px #55af2880 }
.${mount}.btn.info { background: #606266 }
.${mount}.btn.info:focus { box-shadow: 0 0 0 3px #60626680 }
.${mount}.btn.warning { background: #da9328 }
.${mount}.btn.warning:focus { box-shadow: 0 0 0 3px #da932880 }
.${mount}.btn.danger { background: #cc3235 }
.${mount}.btn.danger:focus { box-shadow: 0 0 0 3px #cc323580 }
.${mount}.btn.opacity {
	animation: easeOpacity 1.2s 2;
	animation-fill-mode: forwards;
	will-change: opacity
}
@keyframes easeOpacity {
	from { opacity: 1 }
	50% { opacity: 0.35 }
	to { opacity: 1 }
}

/* 独立组件 - 设置项目 */
.${mount}.setting-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	margin-top: 1em
}
/* 左侧标题 */
.${mount}.setting-item > *:nth-child(1) {
	flex-shrink: 0;
	white-space: nowrap;
}
/* 右侧内容 */
.${mount}.setting-item>*:nth-child(2) {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	max-width: 80%;
	box-sizing: border-box;
}
.${mount}.setting-item>.left:nth-child(2) {
	justify-content: flex-start;
}
.${mount}.setting-item>.right:nth-child(2) {
	justify-content: flex-end;
}
/* 当第二位是容器或输入框/选择框 */
.${mount}.setting-item > div:nth-child(2),
.${mount}.setting-item > input:nth-child(2):not([type="checkbox"]),
.${mount}.setting-item > select:nth-child(2) {
	flex: 1;
	width: 100%;
	min-width: 0;
}
/* 当第二位是单个按钮、链接等操作元素 */
.${mount}.setting-item > button:nth-child(2),
.${mount}.setting-item > a:nth-child(2),
.${mount}.setting-item > .btn:nth-child(2) {
	flex: 0 0 auto; /* 不放大、不缩小，保持原大小 */
	width: fit-content; /* 适应自身宽度 */
	white-space: nowrap; /* 防止文字折行 */
}
/* 当第二位是容器组合：内部有输入框/选择框 */
.${mount}.setting-item > div:nth-child(2) > select,
.${mount}.setting-item > div:nth-child(2) > input:not([type="checkbox"]) {
	flex: 1;
	min-width: 0; /* 允许缩小，触发 ellipsis 省略号 */
}
/* 当第二位是容器组合，内部有按钮 */
.${mount}.setting-item > div:nth-child(2) > button,
.${mount}.setting-item > div:nth-child(2) > a,
.${mount}.setting-item > div:nth-child(2) > .btn {
	flex: 0 0 auto; /* 不放大、不缩小，保持原大小 */
	white-space: nowrap; /* 防止文字折行 */
}
/* 嵌套子设置项防样式污染 */
.${mount}.setting-item .${mount}.setting-item {
	margin: 0;
	gap: 5px
}

/* ----------====================---------- */
.pl-button,
.pl-dropdown-menu {
	transition: all .2s
}

.pl-button {
	position: relative
}

.pl-button .pl-dropdown-menu {
	opacity: 0;
	transform: scaleY(0);
	transform-origin: top;
	pointer-events: none;
	transition: opacity 0.2s cubic-bezier(0.755, 0.05, 0.855, 0.06), transform 0.2s cubic-bezier(0.755, 0.05, 0.855, 0.06); /* Ant Design */
	will-change: transform, opacity;
}
.pl-button .pl-dropdown-menu.reverse {
	opacity: 0;
	transform: scaleY(0);
	transform-origin: bottom;
	pointer-events: none;
	transition: opacity 0.2s cubic-bezier(0.755, 0.05, 0.855, 0.06), transform 0.2s cubic-bezier(0.755, 0.05, 0.855, 0.06); /* Ant Design */
	will-change: transform, opacity;
}
.pl-button:hover .pl-dropdown-menu {
	opacity: 1;
	transform: scaleY(1);
	pointer-events: auto;
	transition: opacity 0.2s cubic-bezier(0.23, 1, 0.32, 1), transform 0.2s cubic-bezier(0.23, 1, 0.32, 1); /* Ant Design */
}

.pl-button-init {
	opacity: 0.5;
	animation: easeInitOpacity 1.2s 5;
	animation-fill-mode: forwards
}
@keyframes easeInitOpacity {
	from { opacity: 0.5 }
	50% { opacity: 1 }
	to { opacity: 0.5 }
}

.pl-dropdown-menu {
	position: absolute;
	z-index: 999;
	min-width: 110px;
	padding: 5px 0;
	border: none;
	border-radius: 5px;
	color: #1D1D1F;
	background: #F5F5F7;
	box-shadow: 0 6px 16px 0 rgba(0,0,0,0.08), 0 3px 6px -4px var(--pl-c-1f, rgba(0, 0, 0, 0.12)), 0 9px 28px 8px var(--pl-c-0d, rgba(0, 0, 0, 0.05)); /* Ant Design */
	-webkit-box-shadow: 0 6px 16px 0 rgba(0,0,0,0.08), 0 3px 6px -4px var(--pl-c-1f, rgba(0, 0, 0, 0.12)), 0 9px 28px 8px var(--pl-c-0d, rgba(0, 0, 0, 0.05)); /* Ant Design */
	text-align: center
}

@media (prefers-color-scheme:dark) {
	.pl-dropdown-menu {
		color: #F5F5F7;
		background: #282829
	}
}

.pl-button-mode {
	display: flex!important;
	align-items: center;
	justify-content: flex-start;
	gap: 5px;
	height: 30px;
	padding: 0 10px !important;
	background-color: transparent;
	color: inherit !important;
	white-space: nowrap;
	cursor: pointer;
	font: 500 12px/normal -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,'Noto Sans SC','Noto Sans',ui-sans-serif,sans-serif,system-ui,'Apple Color Emoji','Segoe UI Emoji','Segoe UI Symbol','Noto Color Emoji',emoji !important;
	transition: background-color .2s;
	will-change: background-color
}

@media (prefers-color-scheme:dark) {
	.pl-dropdown-menu .pl-button-mode {
		color: #F5F5F7 !important
	}
}

.pl-button-mode:hover {
	color: var(--pl-c) !important;
	background-color: var(--pl-c-33) !important
}

@media (prefers-color-scheme:dark) {
	.pl-button-mode:hover {
		color: #F5F5F7 !important;
		background-color: var(--pl-c) !important
	}
}

header[style="display:none;"]~.pl-button {
	display: inline-block;
	position: fixed;
	z-index: 99999;
	top: 0.6em;
	left: 65%
}

.color-button {
	display: inline-flex;
	border: 1px solid var(--pl-c) !important;
	border-color: var(--pl-c) !important;
	background: var(--pl-c) !important;
	transition: background .2s, border-color .2s;
	will-change: background, border-color
}

.color-button:hover {
	border-color: var(--pl-c) !important;
	background: var(--pl-c-b0) !important
}

.ali-button {
	display: flex;
	position: relative;
	align-items: center;
	justify-content: center;
	height: 32px;
	margin-left: 20px;
	padding: 8px 16px;
	border: 0 solid transparent;
	border-radius: 100px;
	background: var(--pl-c);
	color: var(--basic_white);
	font-size: 14px;
	cursor: pointer;
	transition: background .2s;
	will-change: background
}

.ali-button:hover {
	background: var(--pl-c-d0)
}

.ali-btn-icon {
	vertical-align: -0.2em
}

.mcloud-button {
	float: left;
	position: relative;
	margin: 20px 24px 20px 0;
	width: 110px;
	height: 36px;
	background: var(--pl-c);
	border-radius: 2px;
	color: #FFF;
	font-size: 14px;
	line-height: 39px;
	text-align: center;
	cursor: pointer;
	will-change: background
}

.mcloud-button:hover {
	background: var(--pl-c-b0)
}

.mcloud-share-button {
	display: inline-block;
	position: relative;
	height: 36px;
	padding: 0 24px;
	border: 1px solid var(--pl-c);
	border-radius: 2px;
	background: var(--pl-c);
	color: #FFF;
	font-size: 14px;
	line-height: 36px;
	text-align: center;
	will-change: background
}

.mcloud-share-button:hover {
	background: var(--pl-c-b0)
}

.mcloud-btn {
	display: inline-block;
	height: 20px;
	background: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAAAAXNSR0IB2cksfwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAGNQTFRFAAAA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////mkUNoAAAACF0Uk5TAAbHPP9AMRtr9PwrV8zqXfmNgDODHTLD4iJxhGJJ8Z269m0aDgAAAMZJREFUeJzd0ssOgyAQBVDUK74rWq0PFP3/ryxqTMdGqJtuvGHD5CTDTGDs3nFc17kEPcC7BH3At/Tjvk5AYbBU+NcrwghL4uQDk3gtRSF1KWCCQEpghkd+3jp/ICNQoDANU0AQCJQmWAJ3h8+q3mFdvSywQdttsGvRWGAPLReoHXrbG6WWAzBoJ+3DaCnWI39NLbcvszvLeuTB2fYoqbNBNo7sGjzk31BhMsEJitxmiKk8zSQwE8gFjBGcNuCzOmdqPrib5A2JRQ7qK9g+hQAAAABJRU5ErkJggg==") no-repeat;
	background-size: 20px 20px;
	text-indent: 25px;
	line-height: 20px
}

.tcloud-button {
	position: relative;
	height: 30px;
	margin-right: 12px;
	padding: 0 12px;
	border: 1px solid var(--pl-c);
	background: var(--pl-c);
	color: #FFF;
	font-size: 12px;
	line-height: 28px;
	cursor: pointer;
	will-change: background, border-color
}

.tcloud-button:hover {
	border-color: var(--pl-c-b0);
	background: var(--pl-c-b0)
}

.xunlei-button {
	display: inline-flex;
	position: relative;
	align-items: center;
	justify-content: center;
	width: fit-content;
	height: 36px;
	margin-left: 12px;
	padding: 0px 12px;
	border: 0 solid transparent;
	border-radius: 5px;
	background: var(--pl-c);
	box-shadow: 0 0 0 0 transparent;
	color: #FFF;
	font-size: 14px;
	line-height: 1.5;
	white-space: nowrap;
	outline: 0;
	cursor: pointer;
	touch-action: manipulation;
	transition: background .2s, color .2s, border .2s, box-shadow .2s;
	will-change: background
}

.xunlei-button:hover {
	background: var(--pl-c-b0)
}

.guangya-button {
	color: #fff;
	background-color: var(--pl-c);
}

.guangya-button:hover {
	color: #fff !important;
	background-color: var(--pl-c-b0) !important
}

.quark-button,
.uc-button {
	padding: 0 14px;
	background: var(--pl-c) !important;
	background-color: var(--pl-c) !important;
	will-change: background, background-color
}

.uc-btn-icon {
	width: 20px;
	height: 20px;
	vertical-align: -0.3em
}

.uc-button {
	padding: 10px 20px !important
}

.${mount}.input {
	margin: 0;
	padding: 8px 10px !important;
	border: 1px solid #c2c2c2;
	border-radius: 5px;
	appearance: auto !important;
	font-size: 14px !important
}

.center-input {
	text-align: center;
	font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Ubuntu, "Helvetica Neue", sans-serif;
	font-weight: 300
}

.pl-tooltip {
	display: none;
	position: absolute;
	z-index: 110000;
	align-items: center;
	max-width: 600px;
	border-radius: 5px;
	background: #333;
	color: #FFF;
	font-size: 12px;
	line-height: 1.3;
	word-break: break-all;
	will-change: display, top, left
}

.pl-tooltip>* {
	padding: 5px 10px
}

.pl-tooltip.dual>*:first-child {
	border: 1px solid;
	border-color: #333 transparent #333 #333;
	border-radius: 5px 0 0 5px
}

.pl-tooltip.dual>*:last-child {
	border: 1px solid;
	border-color: #333 #333 #333 transparent;
	border-radius: 0 5px 5px 0
}

.pl-loading-box>div>div {
	position: absolute;
	border-radius: 50%
}

.pl-loading-box>div>div:nth-child(1) {
	top: 9px;
	left: 9px;
	width: 82px;
	height: 82px;
	background: #FFF
}

@keyframes load {
	0% {
		transform: rotate(0deg)
	}

	100% {
		transform: rotate(360deg)
	}
}

.pl-loading-box>div>div:nth-child(2) {
	top: 14px;
	left: 38px;
	width: 25px;
	height: 25px;
	background: var(--pl-c);
	transform-origin: 12px 36px;
	animation: load 1s linear infinite
}

.pl-loading {
	display: inline-block;
	width: 16px;
	height: 16px;
	overflow: hidden;
	background: none
}

.pl-loading-box {
	position: relative;
	width: 100%;
	height: 100%;
	transform: translateZ(0) scale(0.16);
	transform-origin: 0 0;
	backface-visibility: hidden
}

.pl-loading-box div {
	box-sizing: content-box
}

.pl-button-save {
	background-color: var(--pl-c) !important;
	color: #FFF !important
}

.pl-button-save:hover {
	background-color: var(--pl-c-d0) !important;
	color: #FFF !important
}

.swal2-container {
	z-index: 100000
}

body.swal2-height-auto {
	height: inherit
}

[class^="swal2-"],
.${mount}.btn {
	transition: all .2s
}

::-webkit-selection {
	background-color: var(--pl-c);
	color: #FFF
}

::-moz-selection {
	background-color: var(--pl-c);
	color: #FFF
}

::selection {
	background-color: var(--pl-c);
	color: #FFF
}

input::-webkit-selection,textarea::-webkit-selection {
	background-color: rgba(100,100,100,.4);
	color: rgba(0,0,0,.87)
}

input::-moz-selection,textarea::-moz-selection {
	background-color: rgba(100,100,100,.4);
	color: rgba(0,0,0,.87)
}

input::-moz-selection,textarea::-moz-selection {
	background-color: rgba(100,100,100,.4);
	color: rgba(0,0,0,.87)
}

input::selection,textarea::selection {
	background-color: rgba(100,100,100,.4);
	color: rgba(0,0,0,.87)
}

/* 适配（改）百度网盘会员青春版 */
a.downloadSubtitle,
button.downloadSubtitle {
	background-color: var(--pl-c);
	transition: all .2s
}

a.downloadSubtitle:hover,
button.downloadSubtitle:hover {
	background-color: var(--pl-c-d0)
}

a.downloadSubtitle:disabled,
button.downloadSubtitle:disabled {
	background-color: var(--pl-c-d0)
}

/* 哪里都没用到的 RGB!
*:not(section,div) {animation: RGB 10s linear infinite}
@keyframes RGB {
	0% {
		filter: hue-rotate(0deg);
	}
	100% {
		filter: hue-rotate(360deg);
	}
} */
`);
		},
};
