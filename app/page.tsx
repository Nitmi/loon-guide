"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  CheckCircle2,
  CircleHelp,
  CloudDownload,
  ExternalLink,
  ImageIcon,
  Link2,
  Maximize2,
  PackagePlus,
  RefreshCcw,
  Settings2,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const IMPORT_URL =
  "https://www.nsloon.com/openloon/import?sub=https%3A%2F%2Fgh.123778.xyz%2FNitmi_Rules%2Fmain%2Floon%2FLoon_Nitmi_Full.conf";
const PLUGIN_MARKET_URL = "https://hub.kelee.one";
const STORAGE_KEY = "nitmi-loon-guide-progress";

const steps = [
  { id: "import", title: "导入基础配置", short: "配置" },
  { id: "settings", title: "完成必要设置", short: "设置" },
  { id: "nodes", title: "导入机场节点", short: "节点" },
  { id: "plugins", title: "按需安装插件", short: "插件" },
  { id: "tune", title: "开始使用与微调", short: "完成" },
];

export default function Home() {
  const [completed, setCompleted] = useState<boolean[]>(() =>
    steps.map(() => false),
  );
  const [hydrated, setHydrated] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          setCompleted(steps.map((_, index) => parsed[index] === true));
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    }
  }, [completed, hydrated]);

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

  const completedCount = completed.filter(Boolean).length;
  const progress = useMemo(
    () => Math.round((completedCount / steps.length) * 100),
    [completedCount],
  );

  const toggleStep = (index: number) => {
    setCompleted((current) =>
      current.map((value, itemIndex) =>
        itemIndex === index ? !value : value,
      ),
    );
  };

  const scrollToNextStep = () => {
    const nextIndex = completed.findIndex((item) => !item);
    const target = steps[nextIndex === -1 ? steps.length - 1 : nextIndex];
    document.getElementById(target.id)?.scrollIntoView({ behavior: "smooth" });
  };

  const resetProgress = () => {
    setCompleted(steps.map(() => false));
    document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回顶部">
          <span className="brand-mark" aria-hidden="true">
            L
          </span>
          <span>Nitmi · Loon Guide</span>
        </a>
        <div className="header-progress" aria-label={`教程进度 ${progress}%`}>
          <span>{completedCount}/5 已完成</span>
          <span className="progress-track" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </span>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={16} aria-hidden="true" /> 给第一次使用 Loon 的你
          </p>
          <h1 id="hero-title">Loon 新手上路</h1>
          <p className="hero-lead">
            不用先搞懂所有名词。跟着 5 个步骤完成基础配置、节点和常用插件，先让
            Loon 正常工作，再慢慢调整。
          </p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={scrollToNextStep}>
              从第一步开始
              <ArrowDown size={19} aria-hidden="true" />
            </button>
            <a className="text-link" href="#route">
              先看完整路线
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="time-note">
            <span className="pulse-dot" aria-hidden="true" />
            通常 10–15 分钟可以完成
          </div>
        </div>

        <div className="route-preview" id="route" aria-label="五步教程路线">
          <p className="route-label">你的上手路线</p>
          <ol>
            {steps.map((step, index) => (
              <li key={step.id} className={completed[index] ? "is-done" : ""}>
                <a href={`#${step.id}`}>
                  <span className="route-number">
                    {completed[index] ? (
                      <Check size={16} aria-hidden="true" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <span>{step.title}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="before-you-start" aria-label="开始前准备">
        <div>
          <CircleHelp size={22} aria-hidden="true" />
          <span>
            <strong>开始前：</strong>请先在 iPhone 或 iPad 上安装并打开 Loon。
          </span>
        </div>
        <span>进度会自动保存在当前设备</span>
      </section>

      <section className="guide-section section-orange" id="import">
        <div className="section-inner">
          <StepHeading
            number="01"
            icon={<CloudDownload size={22} aria-hidden="true" />}
            title="一键导入 Nitmi 配置"
            description="先用维护好的基础配置搭好框架。请在安装了 Loon 的设备上打开下面的按钮。"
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
            <p className="fine-print">按钮会唤起 Loon 并显示配置导入确认。</p>
          </div>

          <StepCheck
            checked={completed[0]}
            label="配置已经成功导入"
            onChange={() => toggleStep(0)}
          />
        </div>
      </section>

      <section className="guide-section section-neutral" id="settings">
        <div className="section-inner">
          <StepHeading
            number="02"
            icon={<Settings2 size={22} aria-hidden="true" />}
            title="照图完成必要设置"
            description="打开 Loon 的设置页面，按照参考图逐项确认。图片很长，点击可以全屏查看细节。"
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
                alt="Loon 设置页面的完整参考图，标注了通用、主机名、DNS 和高级配置中的推荐选项"
              />
            </span>
          </button>

          <p className="source-note">
            设置图由可莉维护，仅作参数参考；不同 Loon 版本的文字位置可能略有差异。
          </p>

          <StepCheck
            checked={completed[1]}
            label="必要设置已经逐项确认"
            onChange={() => toggleStep(1)}
          />
        </div>
      </section>

      <section className="guide-section section-blue" id="nodes">
        <div className="section-inner">
          <StepHeading
            number="03"
            icon={<Link2 size={22} aria-hidden="true" />}
            title="导入机场节点"
            description="你需要一份可用的机场订阅。优先选择最直接的导入方式，遇到问题再尝试下一种。"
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

          <StepCheck
            checked={completed[2]}
            label="节点已经导入并可以连通"
            onChange={() => toggleStep(2)}
          />
        </div>
      </section>

      <section className="guide-section section-green" id="plugins">
        <div className="section-inner plugins-layout">
          <div>
            <StepHeading
              number="04"
              icon={<PackagePlus size={22} aria-hidden="true" />}
              title="按需安装常用插件"
              description="插件不是越多越好。先装你确定需要的功能，使用稳定后再慢慢增加。"
            />
            <div className="plugin-principles">
              <p>
                <CheckCircle2 size={19} aria-hidden="true" />
                优先安装自己能说清用途的插件
              </p>
              <p>
                <CheckCircle2 size={19} aria-hidden="true" />
                一次少装几个，方便排查问题
              </p>
              <p>
                <CheckCircle2 size={19} aria-hidden="true" />
                不用的插件及时停用或删除
              </p>
            </div>
          </div>

          <div className="market-panel">
            <span className="market-kicker">推荐插件市场</span>
            <h3>可莉插件中心</h3>
            <p>按分类浏览常用插件，进入插件详情后再决定是否安装。</p>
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

          <StepCheck
            checked={completed[3]}
            label="需要的插件已经安装"
            onChange={() => toggleStep(3)}
          />
        </div>
      </section>

      <section className="guide-section finish-section" id="tune">
        <div className="section-inner finish-layout">
          <div>
            <StepHeading
              number="05"
              icon={<SlidersHorizontal size={22} aria-hidden="true" />}
              title="先用起来，再慢慢微调"
              description="现在基础流程已经完成。先确认日常访问稳定，再根据自己的习惯调整分组、插件和策略。"
            />

            <div className="final-advice">
              <strong>给新手最重要的一条建议</strong>
              <p>
                不要一开始就堆很多插件，也不要频繁大改配置。每次只改一件事，确认稳定后再继续。
              </p>
            </div>
          </div>

          <div className={`finish-status ${progress === 100 ? "is-complete" : ""}`}>
            <span className="finish-ring" aria-hidden="true">
              {progress === 100 ? <Check size={32} /> : `${progress}%`}
            </span>
            <h3>{progress === 100 ? "Loon 已准备就绪" : "还差一点就完成"}</h3>
            <p>
              {progress === 100
                ? "基础设置、节点和插件都已就位，可以开始日常使用。"
                : `回到上方完成剩余 ${steps.length - completedCount} 个步骤。`}
            </p>
          </div>

          <StepCheck
            checked={completed[4]}
            label="我已完成基础配置并开始使用"
            onChange={() => toggleStep(4)}
          />

          <button className="reset-button" onClick={resetProgress}>
            <RefreshCcw size={16} aria-hidden="true" />
            重新开始教程
          </button>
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
                sizes="96vw"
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
  description,
}: {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="step-heading">
      <div className="step-label">
        <span>{icon}</span>
        STEP {number}
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function StepCheck({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <label className={`step-check ${checked ? "is-checked" : ""}`}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="custom-check" aria-hidden="true">
        {checked && <Check size={17} />}
      </span>
      <span>{label}</span>
    </label>
  );
}
