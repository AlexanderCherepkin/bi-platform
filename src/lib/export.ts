export async function exportCsv(rows: Record<string, unknown>[], filename: string) {
  const XLSX = await import("xlsx");
  const { saveAs } = await import("file-saver");
  if (!rows.length) return;
  const worksheet = XLSX.utils.json_to_sheet(rows as Record<string, string | number>[]);
  const csv = XLSX.utils.sheet_to_csv(worksheet);
  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  saveAs(blob, `${filename}.csv`);
}

export async function exportExcel(rows: Record<string, unknown>[], filename: string) {
  const XLSX = await import("xlsx");
  if (!rows.length) return;
  const worksheet = XLSX.utils.json_to_sheet(rows as Record<string, string | number>[]);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

export async function exportDashboardPdf(element: HTMLElement, filename: string) {
  const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);
  const canvas = await html2canvas(element, { useCORS: true });
  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [canvas.width, canvas.height] });
  pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
  pdf.save(`${filename}.pdf`);
}
