import { useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
} from "@tanstack/react-table";

import { useCatastroData } from "../hooks/useCatastroData";
import { columns } from "../constants/columns";
import { SkeletonRows } from "../../../components/ui/SkeletonRows";
import {
  IconSearch,
  IconChevronFirst,
  IconChevronLeft,
  IconChevronRight,
  IconChevronLast,
  IconDownload,
} from "../../../components/ui/PaginationIcons";
import { exportToExcel } from "../utils/exportToExcel";

import "../../catastro/components/CatastroTable.css";

export const CatastroTable = () => {
  const { mergedData, loading } = useCatastroData();
  const [sorting, setSorting] = useState([]);
  const [filtering, setFiltering] = useState("");

  const table = useReactTable({
    data: mergedData || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: { sorting, globalFilter: filtering },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFiltering,
    initialState: { pagination: { pageSize: 50 } },
  });

  const totalRows = table.getFilteredRowModel().rows.length;
  const { pageIndex, pageSize } = table.getState().pagination;
  const from = pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <div className="table-wrapper">
      {/* Toolbar */}
      <div className="table-toolbar">
        <div className="table-search-box">
          <span className="table-search-icon"><IconSearch /></span>
          <input
            className="table-search-input"
            type="text"
            value={filtering}
            placeholder="Buscar en todos los campos..."
            onChange={(e) => setFiltering(e.target.value)}
          />
        </div>
        {!loading && mergedData && (
          <div className="table-toolbar-right">
            <span className="table-row-count">
              Mostrando <strong>{from}–{to}</strong> de <strong>{totalRows}</strong> registros
            </span>
            <select
              className="pagination-select"
              value={pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
            >
              {[50, 100, 200, 500, 1000, 2000].map((n) => (
                <option key={n} value={n}>{n} filas</option>
              ))}
            </select>
            <button
              className="export-btn"
              onClick={() => exportToExcel(table)}
              title="Exportar a Excel"
            >
              <IconDownload /> Exportar Excel
            </button>
          </div>
        )}
      </div>

      {/* Tabla */}
      <div className="table-scroll">
        <table>
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} onClick={header.column.getToggleSortingHandler()}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {" "}
                    {{ asc: "▲", desc: "▼" }[header.column.getIsSorted() ?? null]}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {loading ? (
              <SkeletonRows rows={8} cols={columns.length} />
            ) : table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <div className="table-empty">
                    <div className="table-empty-icon">📭</div>
                    <div className="table-empty-text">No se encontraron registros</div>
                  </div>
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      <div className="table-pagination">
        <button className="pagination-btn" disabled={!table.getCanPreviousPage()} onClick={() => table.setPageIndex(0)}>
          <IconChevronFirst /> Primera
        </button>
        <button className="pagination-btn" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>
          <IconChevronLeft /> Anterior
        </button>

        <span className="pagination-info">
          Página <strong>{pageIndex + 1}</strong> de <strong>{table.getPageCount()}</strong>
        </span>

        <button className="pagination-btn" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>
          Siguiente <IconChevronRight />
        </button>
        <button className="pagination-btn" disabled={!table.getCanNextPage()} onClick={() => table.setPageIndex(table.getPageCount() - 1)}>
          Última <IconChevronLast />
        </button>

        <div className="pagination-divider" />

        <div className="pagination-goto">
          Ir a:
          <input
            className="pagination-goto-input"
            type="number"
            min={1}
            max={table.getPageCount()}
            defaultValue={pageIndex + 1}
            onChange={(e) => {
              const page = e.target.value ? Number(e.target.value) - 1 : 0;
              table.setPageIndex(page);
            }}
          />
        </div>
      </div>
    </div>
  );
};
