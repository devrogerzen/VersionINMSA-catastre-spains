import * as XLSX from "xlsx";

export const exportToExcel = (table, filename = "catastro-export") => {
  // Toma exactamente las filas filtradas/ordenadas visibles — igual que la tabla
  const rows = table.getFilteredRowModel().rows;

  // Cabeceras desde la definición de columnas
  const headers = table
    .getAllColumns()
    .map((col) => col.columnDef.header);

  // Filas como arrays de valores en el mismo orden que las columnas
  const data = rows.map((row) =>
    row.getVisibleCells().map((cell) => cell.getValue() ?? "")
  );

  const worksheet = XLSX.utils.aoa_to_sheet([headers, ...data]);

  // Ancho automático por columna
  worksheet["!cols"] = headers.map((h, i) => {
    const maxLen = Math.max(
      String(h).length,
      ...data.map((row) => String(row[i] ?? "").length)
    );
    return { wch: Math.min(maxLen + 2, 40) };
  });

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Catastro");

  const timestamp = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(workbook, `${filename}-${timestamp}.xlsx`);
};
