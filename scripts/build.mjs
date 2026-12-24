import { log } from "node:console";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, sep } from "node:path";
import { argv } from "node:process";
import { fileURLToPath, URL } from "node:url";
import { Script } from "node:vm";

const src = fileURLToPath(new URL("../src/", import.meta.url));
export const output = fileURLToPath(new URL("../（改）网盘直链下载助手.user.js", import.meta.url));

export function assemble(directory = src) {
	const unused = new Set(readdirSync(directory, { recursive: true })
		.filter(name => /\.m?js$/.test(name))
		.map(name => name.split(sep).join("/")));

	function read(name) {
		if (!unused.delete(name)) throw new Error(`源码文件不存在或重复引用：${name}`);
		return readFileSync(join(directory, name), "utf8").replaceAll("\r\n", "\n").replace(/\n$/, "");
	}

	// 仅展开入口中的指令，保留源码里的模板字符串、缩进和原有闭包。
	const source = read("main.js").replace(/^[ \t]*\/\/ @(include|members) (.+)$/gm, (_, kind, name) => {
		const part = read(name.trim());
		if (kind === "include") return part;
		const lines = part.split("\n");
		if (lines.shift() !== "export default {" || lines.pop() !== "};") {
			throw new Error(`${name} 应以单独一行 export default { 开头，以单独一行 }; 结尾`);
		}
		return lines.join("\n");
	});

	if (unused.size) throw new Error(`src/main.js 未引用：${[...unused].join(", ")}`);
	if (!source.startsWith("// ==UserScript==\n") || !source.includes("\n// ==/UserScript==\n")) {
		throw new Error("缺少油猴脚本头");
	}
	new Script(source, { filename: output });
	return source.replaceAll("\n", "\r\n");
}

if (argv[1] === fileURLToPath(import.meta.url)) {
	writeFileSync(output, assemble());
	log(`已生成 ${output}`);
}
