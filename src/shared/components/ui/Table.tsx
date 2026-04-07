import React from "react";

export const Table = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`w-full overflow-auto rounded-xl border border-border bg-surface modern-glass ${className}`}>
    <table className="w-full caption-bottom text-sm">
      {children}
    </table>
  </div>
);

export const TableHeader = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <thead className={`border-b border-border bg-surface-hover/50 ${className}`}>
    {children}
  </thead>
);

export const TableBody = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <tbody className={`[&_tr:last-child]:border-0 ${className}`}>
    {children}
  </tbody>
);

export const TableRow = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <tr className={`border-b border-border transition-colors hover:bg-surface-hover/50 data-[state=selected]:bg-surface-hover ${className}`}>
    {children}
  </tr>
);

export const TableHead = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <th className={`h-12 px-4 text-left align-middle font-medium text-text-muted [&:has([role=checkbox])]:pr-0 ${className}`}>
    {children}
  </th>
);

export const TableCell = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <td className={`p-4 align-middle text-text [&:has([role=checkbox])]:pr-0 ${className}`}>
    {children}
  </td>
);
