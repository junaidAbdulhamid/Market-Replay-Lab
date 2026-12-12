export interface AccountTableData {
  className: string;
  columns: { label: string; className: string }[];
  rows: { className: string; cells: { className: string; parts: {
    text: string | null; tag?: string; className?: string | null; href?: string | null;
  }[] }[] }[];
}
