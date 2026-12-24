import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { assemble, output } from "../scripts/build.mjs";

function fixture(t) {
	const directory = mkdtempSync(join(tmpdir(), "linkswift-"));
	t.after(() => rmSync(directory, { recursive: true, force: true }));
	const write = (name, text) => writeFileSync(join(directory, name), text);
	write("metadata.js", "// ==UserScript==\r\n// ==/UserScript==\r\n");
	write("main.js", "// @include metadata.js\nconst api = {\n\t// @members client.mjs\n};\n");
	write("client.mjs", 'export default {\n\tname: "$&",\n};\n');
	return { write, build: () => assemble(directory) };
}

test("根目录产物与源码一致，只有一个油猴脚本头和启动入口", () => {
	const script = readFileSync(output, "utf8");
	assert.equal(script, assemble());
	assert.equal(script.match(/^\/\/ ==UserScript==$/gm)?.length, 1);
	assert.equal(script.match(/^\/\/ ==\/UserScript==$/gm)?.length, 1);
	assert.equal(script.match(/^\s*main\.init\(\);$/gm)?.length, 1);
	assert.doesNotMatch(script, /^\s*\/\/ @(include|members) /m);
});

test("按入口顺序拼装，保留源码中的特殊字符并统一换行", t => {
	const { build } = fixture(t);
	assert.equal(build(), '// ==UserScript==\r\n// ==/UserScript==\r\nconst api = {\r\n\tname: "$&",\r\n};');
});

test("缺失、重复和遗漏的源码在构建时报告文件名", t => {
	const { write, build } = fixture(t);
	write("main.js", "// @include missing.js");
	assert.throws(build, /missing\.js/);
	write("main.js", "// @include metadata.js\n// @include metadata.js");
	assert.throws(build, /重复引用.*metadata\.js/);
	write("main.js", "// @include metadata.js");
	assert.throws(build, /未引用.*client\.mjs/);
});

test("对象包装错误或拼装后语法无效时拒绝生成脚本", t => {
	const { write, build } = fixture(t);
	write("client.mjs", "export default {};");
	assert.throws(build, /client\.mjs/);
	write("client.mjs", "export default {\n\tname: ,\n};");
	assert.throws(build, SyntaxError);
});
