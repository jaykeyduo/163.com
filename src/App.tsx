import { useMemo, useState } from "react";
import { PaperForm } from "./components/PaperForm";
import { SwForm } from "./components/SwForm";
import { declarationToWorkbook, workbookToArrayBuffer } from "./lib/excel";
import { jg01Html, swDraftHtml, downloadBuffer, downloadTextFile } from "./lib/htmlDraft";
import { requiredMissing, setHead } from "./lib/mapToDeclaration";
import { ingestSource } from "./lib/readFile";
import { SAMPLE_DO_FILENAME, SAMPLE_DO_TEXT } from "./lib/sampleDo";
import type { Declaration, GoodsLine, ParseResult } from "./lib/types";

type View = "sw" | "paper";

export function App() {
  const [pasted, setPasted] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ParseResult | null>(null);
  const [view, setView] = useState<View>("sw");
  const [sampleLoaded, setSampleLoaded] = useState(false);

  const missing = useMemo(() => (result ? requiredMissing(result.declaration) : []), [result]);

  async function loadFrom(file: File | null, text: string, markSample = false) {
    setBusy(true);
    setError("");
    try {
      const next = await ingestSource(file, text, result?.declaration);
      if (markSample) {
        next.declaration.sourceFile = SAMPLE_DO_FILENAME;
        next.do.fileName = SAMPLE_DO_FILENAME;
      }
      setResult(next);
      setSampleLoaded(markSample);
    } catch (err) {
      setError(err instanceof Error ? err.message : "无法读取该文件");
    } finally {
      setBusy(false);
    }
  }

  function updateHead(key: string, value: string) {
    setResult((cur) => (cur ? { ...cur, declaration: setHead(cur.declaration, key, value) } : cur));
  }

  function updateGoods(index: number, patch: Partial<GoodsLine>) {
    setResult((cur) => {
      if (!cur) return cur;
      const goods = cur.declaration.goods.map((g, i) => (i === index ? { ...g, ...patch, source: "user" as const } : g));
      return { ...cur, declaration: { ...cur.declaration, goods } };
    });
  }

  function exportExcel(decl: Declaration) {
    const buf = workbookToArrayBuffer(declarationToWorkbook(decl));
    const base = decl.head.billNo.value || "declaration";
    downloadBuffer(`${base}-报关单草单.xlsx`, buf, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  }

  function exportHtml(decl: Declaration, kind: View) {
    const base = decl.head.billNo.value || "declaration";
    const html = kind === "paper" ? jg01Html(decl) : swDraftHtml(decl);
    downloadTextFile(`${base}-${kind === "paper" ? "JG01" : "单一窗口"}草单.html`, html, "text/html;charset=utf-8");
  }

  return (
    <div className="app">
      <aside className="rail">
        <div className="brand">
          <strong>提货单转报关单草单</strong>
          <span>DO → Excel → 单一窗口 HTML</span>
        </div>
        <ol className="steps">
          <li>读取船公司/货代 DO</li>
          <li>生成可改的单一窗口 Excel</li>
          <li>导出报关单草单 HTML</li>
        </ol>
        <label className="file-btn">
          <input
            type="file"
            accept=".pdf,.xlsx,.xls,.csv,.txt,.doc,.docx"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void loadFrom(file, "", false);
              event.target.value = "";
            }}
          />
          {busy ? "正在读取…" : "上传 DO / Excel"}
        </label>
        <button type="button" className="text-btn" onClick={() => void loadFrom(null, SAMPLE_DO_TEXT, true)}>
          载入合成样例 DO
        </button>
        <label className="paste-lab" htmlFor="do-paste">
          或粘贴 DO 文本
        </label>
        <textarea
          id="do-paste"
          value={pasted}
          onChange={(event) => setPasted(event.target.value)}
          placeholder="提单号、船名航次、箱号、件毛体…"
        />
        <button type="button" className="text-btn" disabled={!pasted.trim()} onClick={() => void loadFrom(null, pasted, false)}>
          解析粘贴内容
        </button>
        {error ? <p className="err">{error}</p> : null}
        {sampleLoaded ? <p className="sample-flag">当前为合成样例，不是真实客户单证。</p> : null}
        {result ? (
          <div className="status">
            <p>
              来源 <b>{result.declaration.sourceFile}</b>
            </p>
            <p>
              提单 {result.declaration.head.billNo.value || "—"} · 集装箱 {result.declaration.containers.length}
            </p>
            {result.warnings.length > 0 ? (
              <ul>
                {result.warnings.map((w) => (
                  <li key={w.code + w.message}>{w.message}</li>
                ))}
              </ul>
            ) : (
              <p>运输字段已从 DO 抽出。</p>
            )}
            {missing.length > 0 ? (
              <p className="miss">必填未填：{missing.slice(0, 8).join("、")}{missing.length > 8 ? "…" : ""}</p>
            ) : (
              <p>表头必填已齐，请再核表体商品编号与价格。</p>
            )}
            <div className="export">
              <button type="button" onClick={() => exportExcel(result.declaration)}>
                下载 Excel
              </button>
              <button type="button" onClick={() => exportHtml(result.declaration, "sw")}>
                下载单一窗口 HTML
              </button>
              <button type="button" onClick={() => exportHtml(result.declaration, "paper")}>
                下载 JG01 HTML
              </button>
            </div>
            <p className="fine">单证只在本机处理，不会上传。Excel 改完后可再导入回填草单。</p>
          </div>
        ) : (
          <p className="fine">支持 PDF 文字层、Excel、CSV、TXT。扫描件请先转文字或手填 Excel。</p>
        )}
      </aside>
      <main className="stage">
        {result ? (
          <>
            <div className="stage-bar">
              <div className="tabs" role="tablist">
                <button type="button" role="tab" aria-selected={view === "sw"} className={view === "sw" ? "on" : ""} onClick={() => setView("sw")}>
                  单一窗口草单
                </button>
                <button type="button" role="tab" aria-selected={view === "paper"} className={view === "paper" ? "on" : ""} onClick={() => setView("paper")}>
                  JG01 打印版
                </button>
              </div>
              <button type="button" className="print" onClick={() => window.print()}>
                打印当前草单
              </button>
            </div>
            {view === "sw" ? (
              <SwForm decl={result.declaration} onHead={updateHead} onGoods={updateGoods} />
            ) : (
              <PaperForm decl={result.declaration} />
            )}
          </>
        ) : (
          <EmptyState onSample={() => void loadFrom(null, SAMPLE_DO_TEXT, true)} />
        )}
      </main>
    </div>
  );
}

function EmptyState({ onSample }: { onSample: () => void }) {
  return (
    <div className="empty">
      <h1>把提货单收成一张能对着单一窗口填的草单</h1>
      <p>
        读取船公司 Delivery Order，抽出提单、船名航次、箱号、件毛体和收发货人，写成与单一窗口字段同名的 Excel，再生成黄底必填的进口报关单录入草单。
      </p>
      <button type="button" onClick={onSample}>
        先看一票合成样例
      </button>
      <dl>
        <div>
          <dt>DO</dt>
          <dd>{SAMPLE_DO_FILENAME}</dd>
        </div>
        <div>
          <dt>Excel</dt>
          <dd>表头 / 表体 / 集装箱</dd>
        </div>
        <div>
          <dt>HTML</dt>
          <dd>单一窗口录入界面 + JG01 横版</dd>
        </div>
      </dl>
    </div>
  );
}
