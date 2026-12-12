import { createElement, Fragment } from "react";
import type { AccountTableData } from "../../src/data/account-table";

export function AccountTable({ table }: { table: AccountTableData }) {
  return <table className={table.className}>
    <thead><tr>{table.columns.map(column => <th key={column.label} className={column.className}>{column.label}</th>)}</tr></thead>
    <tbody>{table.rows.map((row, index) => <tr key={index} className={row.className}>
      {row.cells.map((cell, i) => <td key={i} className={cell.className}>{cell.parts.map((part, j) =>
        <Fragment key={j}>{part.tag
          ? createElement(part.tag, { className: part.className, href: part.href }, part.text || undefined)
          : part.text ?? "—"}</Fragment>
      )}</td>)}
    </tr>)}</tbody>
  </table>;
}
