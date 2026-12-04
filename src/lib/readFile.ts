import { parseWorkbookFile, isDeclarationWorkbook, workbookToDeclaration, workbookToLooseText } from "./excel";
import { parseDeliveryOrderText } from "./parseDo";
import { mapDoToDeclaration } from "./mapToDeclaration";
import type { Declaration, ParseResult } from "./types";

async function readAsArrayBuffer(file: File): Promise<ArrayBuffer> {
  return await file.arrayBuffer();
}

async function readAsText(file: File): Promise<string> {
  return await file.text();
}

async function extractPdfText(data: ArrayBuffer): Promise<string> {
  const pdfjs = await import("pdfjs-dist");
  const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  const doc = await pdfjs.getDocument({ data }).promise;
  const pages: string[] = [];
  for (let i = 1; i <= doc.numPages; i += 1) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    const line = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ");
    pages.push(line);
  }
  return pages.join("\n");
}

export async function ingestSource(
  file: File | null,
  pasted: string,
  existing?: Declaration | null,
): Promise<ParseResult> {
  if (file) {
    const name = file.name.toLowerCase();
    if (name.endsWith(".xlsx") || name.endsWith(".xls") || name.endsWith(".csv")) {
      const wb = parseWorkbookFile(await readAsArrayBuffer(file));
      if (isDeclarationWorkbook(wb) && existing) {
        const declaration = workbookToDeclaration(wb, existing);
        return {
          do: parseDeliveryOrderText(declaration.rawDoText || workbookToLooseText(wb), file.name),
          declaration: { ...declaration, sourceFile: file.name },
          warnings: [{ code: "excel", message: "已按单一窗口 Excel 工作簿回读表头、表体、集装箱" }],
        };
      }
      if (isDeclarationWorkbook(wb)) {
        const loose = parseDeliveryOrderText(workbookToLooseText(wb), file.name);
        const mapped = mapDoToDeclaration(loose);
        return {
          ...mapped,
          declaration: workbookToDeclaration(wb, mapped.declaration),
          warnings: [
            ...mapped.warnings,
            { code: "excel", message: "识别为报关单工作簿，已套入单一窗口字段" },
          ],
        };
      }
      const text = workbookToLooseText(wb);
      return mapDoToDeclaration(parseDeliveryOrderText(text, file.name));
    }
    if (name.endsWith(".pdf")) {
      const text = await extractPdfText(await readAsArrayBuffer(file));
      if (!text.trim()) {
        const empty = mapDoToDeclaration(parseDeliveryOrderText("", file.name));
        empty.warnings.push({
          code: "pdf",
          message: "PDF 没有文字层（可能是扫描件），请粘贴文本或改用 Excel",
        });
        return empty;
      }
      return mapDoToDeclaration(parseDeliveryOrderText(text, file.name));
    }
    const text = await readAsText(file);
    return mapDoToDeclaration(parseDeliveryOrderText(text, file.name));
  }
  return mapDoToDeclaration(parseDeliveryOrderText(pasted, "pasted.txt"));
}
