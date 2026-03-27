import React, { useEffect, useState } from "react";

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
} from "@tanstack/react-table";

import "./Table.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// ─── Lógica de transformación/merge de datos ─────────────────────────────────

export const mergeData = (data) => {
  const rfc20Data = [];
  const rfc14Data = [];

  data.forEach((item) => {
    if (
      item.consulta_dnprcResult &&
      item.consulta_dnprcResult.lrcdnp &&
      item.consulta_dnprcResult.lrcdnp.rcdnp
    ) {
      item.consulta_dnprcResult.lrcdnp.rcdnp.forEach((rcdnp) => {
        rfc20Data.push({
          rfc: item.rfc.slice(0, 14),
          rfcfull: item.rfc,
          cudnp: item.consulta_dnprcResult.control?.cudnp,
          cucons: item.consulta_dnprcResult.control?.cucons,
          ant: rcdnp.debi.ant,
          cpt: rcdnp.debi.cpt,
          luso: rcdnp.debi.luso,
          sfc: rcdnp.debi.sfc,
          cmc: rcdnp.dt.cmc,
          nm: rcdnp.dt.nm,
          np: rcdnp.dt.np,
          dm: rcdnp.dt.locs.lous.lourb.dm,
          dp: rcdnp.dt.locs.lous.lourb.dp,
          cv: rcdnp.dt.locs.lous.lourb.dir.cv,
          nv: rcdnp.dt.locs.lous.lourb.dir.nv,
          pnp: rcdnp.dt.locs.lous.lourb.dir.pnp,
          snp: rcdnp.dt.locs.lous.lourb.dir.snp,
          tv: rcdnp.dt.locs.lous.lourb.dir.tv,
          es: rcdnp.dt.locs.lous.lourb.loint.es,
          pt: rcdnp.dt.locs.lous.lourb.loint.pt,
          pu: rcdnp.dt.locs.lous.lourb.loint.pu,
          cm: rcdnp.dt.loine.cm,
          cp: rcdnp.dt.loine.cp,
          car: rcdnp.rc.car,
          cc1: rcdnp.rc.cc1,
          cc2: rcdnp.rc.cc2,
          pc1: rcdnp.rc.pc1,
          pc2: rcdnp.rc.pc2,
        });
      });
    } else if (
      item.consulta_dnprcResult &&
      item.consulta_dnprcResult.bico &&
      item.consulta_dnprcResult.bico.lcons
    ) {
      item.consulta_dnprcResult.bico.lcons.forEach((lcons) => {
        rfc14Data.push({
          rfc: item.rfc.slice(0, 14),
          rfcfull:
            item.rfc.length == 20
              ? item.rfc
              : item.rfc +
                item.consulta_dnprcResult.bico.bi.idbi.rc.car +
                item.consulta_dnprcResult.bico.bi.idbi.rc.cc1 +
                item.consulta_dnprcResult.bico.bi.idbi.rc.cc2,
          cudnp: item.consulta_dnprcResult.control?.cudnp,
          cucons: item.consulta_dnprcResult.control?.cucons,
          lcd: lcons.lcd,
          stl: lcons.dfcons.stl,
          ldt: item.consulta_dnprcResult.bico.bi.ldt,
          ant: item.consulta_dnprcResult.bico?.bi?.debi?.ant,
          cpt: item.consulta_dnprcResult.bico?.bi?.debi?.cpt,
          luso: item.consulta_dnprcResult.bico?.bi?.debi?.luso,
          sfc: item.consulta_dnprcResult.bico.bi.debi.sfc,
          cmc: item.consulta_dnprcResult.bico.bi.dt.cmc,
          nm: item.consulta_dnprcResult.bico.bi.dt.nm,
          np: item.consulta_dnprcResult.bico.bi.dt.np,
          dm: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dm,
          dp: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dp,
          cv: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dir.cv,
          nv: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dir.nv,
          pnp: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dir.pnp,
          snp: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dir.snp,
          tv: item.consulta_dnprcResult.bico.bi.dt.locs.lous.lourb.dir.tv,
          cm: item.consulta_dnprcResult.bico.bi.dt.loine.cm,
          cp: item.consulta_dnprcResult.bico.bi.dt.loine.cp,
          cn: item.consulta_dnprcResult.bico.bi.idbi.cn,
          car: item.consulta_dnprcResult.bico.bi.idbi.rc.car,
          cc1: item.consulta_dnprcResult.bico.bi.idbi.rc.cc1,
          cc2: item.consulta_dnprcResult.bico.bi.idbi.rc.cc2,
          pc1: item.consulta_dnprcResult.bico.bi.idbi.rc.pc1,
          pc2: item.consulta_dnprcResult.bico.bi.idbi.rc.pc2,
          es: lcons.dt?.lourb?.loint?.es,
          pt: lcons.dt?.lourb?.loint?.pt,
          pu: lcons.dt?.lourb?.loint?.pu,
          dtip: lcons.dvcons?.dtip,
        });
      });
    }
  });

  return rfc14Data.map((rfc14Item) => {
    const matchingRfc20Items = rfc20Data.filter(
      (rfc20Item) => rfc20Item.rfc === rfc14Item.rfc
    );
    if (matchingRfc20Items.length > 0) {
      return { ...rfc14Item, rfc20Data: matchingRfc20Items };
    }
    return rfc14Item;
  });
};

// ─── Columnas ─────────────────────────────────────────────────────────────────

const columns = [
  { header: "Ref. Catastral", accessorKey: "rfc" },
  { header: "Ref. Completa", accessorKey: "rfcfull" },
  { header: "Nº Inmuebles", accessorKey: "cudnp" },
  { header: "Nº Uds. Constructivas", accessorKey: "cucons" },
  { header: "Antigüedad", accessorKey: "ant" },
  { header: "Coef. Participación", accessorKey: "cpt" },
  { header: "Uso Inmueble", accessorKey: "luso" },
  { header: "Superficie", accessorKey: "sfc" },
  { header: "Cód. Municipio", accessorKey: "cmc" },
  { header: "Municipio", accessorKey: "nm" },
  { header: "Provincia", accessorKey: "np" },
  { header: "Distrito Municipal", accessorKey: "dm" },
  { header: "C.P.", accessorKey: "dp" },
  { header: "Cód. Vía", accessorKey: "cv" },
  { header: "Nombre Vía", accessorKey: "nv" },
  { header: "Nº Policía 1", accessorKey: "pnp" },
  { header: "Nº Policía 2", accessorKey: "snp" },
  { header: "Tipo Vía", accessorKey: "tv" },
  { header: "Escalera", accessorKey: "es" },
  { header: "Planta", accessorKey: "pt" },
  { header: "Puerta", accessorKey: "pu" },
  { header: "RC pos. 1–7", accessorKey: "pc1" },
  { header: "RC pos. 8–14", accessorKey: "pc2" },
  { header: "RC pos. 15–19", accessorKey: "car" },
  { header: "Dígito ctrl. 1", accessorKey: "cc1" },
  { header: "Dígito ctrl. 2", accessorKey: "cc2" },
  { header: "Dom. Tributario", accessorKey: "ldt" },
  { header: "Cód. Mun. INE", accessorKey: "cm" },
  { header: "Cód. Prov. INE", accessorKey: "cp" },
  { header: "Tipo Bien", accessorKey: "cn" },
  { header: "Uso Unidad", accessorKey: "lcd" },
  { header: "Sup. Ud. Constructiva", accessorKey: "stl" },
  { header: "Tipo Documento", accessorKey: "dtip" },
];

// ─── Skeleton ─────────────────────────────────────────────────────────────────

const SkeletonRows = ({ rows = 8, cols = 10 }) =>
  Array.from({ length: rows }).map((_, i) => (
    <tr key={i} className="table-skeleton-row">
      {Array.from({ length: cols }).map((_, j) => (
        <td key={j}>
          <div className="skeleton-cell" style={{ width: `${60 + Math.random() * 40}%` }} />
        </td>
      ))}
    </tr>
  ));

// ─── Iconos inline ────────────────────────────────────────────────────────────

const IconSearch = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);

const IconChevronFirst = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/>
  </svg>
);

const IconChevronLeft = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6"/>
  </svg>
);

const IconChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6"/>
  </svg>
);

const IconChevronLast = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>
  </svg>
);

// ─── Componente Table ─────────────────────────────────────────────────────────

export const Table = () => {
  const [data, setData] = useState(null);
  const [mergedData, setMergedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sorting, setSorting] = useState([]);
  const [filtering, setFiltering] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_URL}/api/data`);
        const json = await res.json();
        setData(json);
      } catch (error) {
        console.log(error + " Este es un error principal");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (data) {
      setMergedData(mergeData(data));
    }
  }, [data]);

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
