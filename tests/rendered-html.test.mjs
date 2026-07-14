import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the complete Loon beginner guide", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="zh-CN">/);
  assert.match(html, /<title>Loon 新手上路｜5 步完成基础配置<\/title>/);
  assert.match(html, /一键导入 Nitmi 配置/);
  assert.match(html, /一定要关闭“全覆盖更新”/);
  assert.match(html, /照图完成必要设置/);
  assert.match(html, /导入机场节点/);
  assert.match(html, /hub\.kelee\.one/);
  assert.match(html, /开始使用与微调/);
  assert.doesNotMatch(html, /先看完整路线|你的上手路线|开始前：/);
  assert.doesNotMatch(html, /不用先搞懂所有名词|先用维护好的基础配置搭好框架/);
  assert.match(html, /http:\/\/localhost(?::3000)?\/og\.png/);
  assert.doesNotMatch(html, /type="checkbox"|教程进度|\/5 已完成/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});

test("ships finished assets without the starter preview", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /loon-config-diagram\.png/);
  assert.doesNotMatch(page, /localStorage|type="checkbox"|StepCheck/);
  assert.match(layout, /openGraph/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.doesNotMatch(page + layout, /_sites-preview|codex-preview/);

  await Promise.all([
    access(new URL("../public/loon-config-diagram.png", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
    access(new URL("../public/favicon.png", import.meta.url)),
  ]);
  await assert.rejects(access(new URL("../app/_sites-preview", templateRoot)));
});
