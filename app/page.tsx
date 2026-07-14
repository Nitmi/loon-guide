"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  CloudDownload,
  ExternalLink,
  ImageIcon,
  Link2,
  Maximize2,
  PackagePlus,
  Settings2,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const IMPORT_URL =
  "https://www.nsloon.com/openloon/import?sub=https%3A%2F%2Fgh.123778.xyz%2FNitmi_Rules%2Fmain%2Floon%2FLoon_Nitmi_Full.conf";
const PLUGIN_MARKET_URL = "https://hub.kelee.one";

export default function Home() {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewOpen(false);
    };

    document.body.classList.add("preview-lock");
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("preview-lock");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [previewOpen]);

  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回顶部">
          <span className="brand-mark" aria-hidden="true">
            L
          </span>
          <span>Nitmi · Loon Guide</span>
        </a>
        <span className="header-summary">5 步 · 约 10–15 分钟</span>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div>
          <h1 id="hero-title">Loon 新手上路</h1>
          <p>5 步完成基础配置</p>
        </div>
      </section>

      <section className="guide-section section-orange" id="import">
        <div className="section-inner">
          <StepHeading
            number="01"
            icon={<CloudDownload size={22} aria-hidden="true" />}
            title="一键导入 Nitmi 配置"
          />

          <div className="action-panel">
            <div className="warning-box">
              <span className="warning-symbol" aria-hidden="true">
                !
              </span>
              <div>
                <strong>导入前先检查</strong>
                <p>
                  一定要关闭“全覆盖更新”。开启后可能覆盖你已经保存的本地内容。
                </p>
              </div>
            </div>
            <a className="button button-primary" href={IMPORT_URL}>
              <CloudDownload size={19} aria-hidden="true" />
              一键导入 Nitmi 配置
              <ExternalLink size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="guide-section section-neutral" id="settings">
        <div className="section-inner">
          <StepHeading
            number="02"
            icon={<Settings2 size={22} aria-hidden="true" />}
            title="照图完成必要设置"
          />

          <button
            className="diagram-button"
            onClick={() => setPreviewOpen(true)}
            aria-label="放大查看 Loon 设置参考图"
          >
            <span className="diagram-toolbar">
              <span>
                <ImageIcon size={18} aria-hidden="true" />
                Loon 必要设置参考图
              </span>
              <span className="icon-label">
                <Maximize2 size={17} aria-hidden="true" />
                放大
              </span>
            </span>
            <span className="diagram-window">
              <Image
                src="/loon-config-diagram.png"
                width={4953}
                height={8368}
                sizes="(max-width: 760px) 92vw, 980px"
                unoptimized
                alt="Loon 设置页面的完整参考图，标注了通用、主机名、DNS 和高级配置中的推荐选项"
              />
            </span>
          </button>

          <p className="source-note">
            设置图由可莉维护，不同 Loon 版本的文字位置可能略有差异。
          </p>
        </div>
      </section>

      <section className="guide-section section-blue" id="nodes">
        <div className="section-inner">
          <StepHeading
            number="03"
            icon={<Link2 size={22} aria-hidden="true" />}
            title="导入机场节点"
          />

          <div className="route-cards">
            <article>
              <span className="card-index">优先</span>
              <h3>机场支持一键导入 Loon</h3>
              <p>在机场网站或客户端中找到“一键导入 Loon”，直接点击并确认。</p>
            </article>
            <article>
              <span className="card-index">常见</span>
              <h3>只有“复制订阅地址”</h3>
              <p>
                复制链接后，在 Loon 中进入“节点 → 添加订阅 → URL”，粘贴并导入。
              </p>
            </article>
            <article>
              <span className="card-index">备选</span>
              <h3>提供 Shadowrocket 链接</h3>
              <p>这类链接通常也能在 Loon 中使用，可以按 URL 订阅方式尝试导入。</p>
            </article>
          </div>

          <div className="decision-note">
            <div>
              <strong>还是无法导入？</strong>
              <p>
                尝试用 Sub-Store 转换。转换后仍不可用，通常是机场节点协议不受 Loon
                支持，建议联系机场客服确认兼容性。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="guide-section section-green" id="plugins">
        <div className="section-inner plugins-layout">
          <div>
            <StepHeading
              number="04"
              icon={<PackagePlus size={22} aria-hidden="true" />}
              title="安装常用插件"
            />
            <div className="plugin-principles">
              <p>
                <CheckCircle2 size={19} aria-hidden="true" />
                只安装明确需要的插件，一次少装几个
              </p>
            </div>
          </div>

          <div className="market-panel">
            <span className="market-kicker">推荐插件市场</span>
            <h3>可莉插件中心</h3>
            <a
              className="button button-dark"
              href={PLUGIN_MARKET_URL}
              target="_blank"
              rel="noreferrer"
            >
              打开 hub.kelee.one
              <ExternalLink size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="guide-section finish-section" id="tune">
        <div className="section-inner finish-layout">
          <div>
            <StepHeading
              number="05"
              icon={<SlidersHorizontal size={22} aria-hidden="true" />}
              title="开始使用与微调"
            />

            <div className="final-advice">
              <p>
                每次只改一项配置，确认稳定后再继续。
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">
            L
          </span>
          <div>
            <strong>Loon 新手上路</strong>
            <span>基于 Nitmi Rules 使用教程整理</span>
          </div>
        </div>
        <a
          href="https://github.com/Nitmi/Nitmi_Rules"
          target="_blank"
          rel="noreferrer"
        >
          查看项目来源
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </footer>

      {previewOpen && (
        <div
          className="preview-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Loon 设置参考图全屏预览"
          onClick={() => setPreviewOpen(false)}
        >
          <div className="preview-sheet" onClick={(event) => event.stopPropagation()}>
            <div className="preview-header">
              <span>Loon 必要设置参考图</span>
              <button
                className="icon-button"
                onClick={() => setPreviewOpen(false)}
                aria-label="关闭预览"
                title="关闭"
                autoFocus
              >
                <X size={21} aria-hidden="true" />
              </button>
            </div>
            <div className="preview-scroll">
              <Image
                src="/loon-config-diagram.png"
                width={4953}
                height={8368}
                sizes="(max-width: 640px) 1100px, 1100px"
                unoptimized
                alt="Loon 设置页面的完整参考图"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function StepHeading({
  number,
  icon,
  title,
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="step-heading">
      <div className="step-label">
        <span>{icon}</span>
        STEP {number}
      </div>
      <h2>{title}</h2>
    </div>
  );
}
