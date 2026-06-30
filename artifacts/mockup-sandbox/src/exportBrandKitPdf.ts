import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export interface BoardExportEntry {
  element: HTMLElement;
  title: string;
}

export async function exportBrandKitPdf(
  boards: BoardExportEntry[],
  onProgress?: (step: number, total: number) => void,
  filename = "Ripple-Brand-Kit.pdf",
): Promise<void> {
  const A4_W = 297;
  const A4_H = 210;
  const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });

  for (let i = 0; i < boards.length; i++) {
    const { element } = boards[i];
    onProgress?.(i, boards.length);

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#F0FAFF",
      logging: false,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    });

    const imgData = canvas.toDataURL("image/jpeg", 0.92);
    const imgW = canvas.width;
    const imgH = canvas.height;

    const ratio = Math.min(A4_W / imgW, A4_H / imgH);
    const drawW = imgW * ratio;
    const drawH = imgH * ratio;
    const offsetX = (A4_W - drawW) / 2;
    const offsetY = (A4_H - drawH) / 2;

    if (i > 0) pdf.addPage();
    pdf.addImage(imgData, "JPEG", offsetX, offsetY, drawW, drawH);
  }

  onProgress?.(boards.length, boards.length);
  pdf.save(filename);
}
