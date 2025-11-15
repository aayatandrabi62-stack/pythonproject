import { Edit2, Trash2 } from 'lucide-react';

interface DataTableProps {
  data: any[];
  columns: { key: string; label: string }[];
  onEdit: (record: any) => void;
  onDelete: (id: number) => void;
}

export default function DataTable({ data, columns, onEdit, onDelete }: DataTableProps) {
  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        No records found. Click "Add New" to create one.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-slate-100 border-b border-slate-200">
            <th className="text-left px-4 py-3 text-sm font-semibold text-slate-700">ID</th>
            {columns.map((col) => (
              <th key={col.key} className="text-left px-4 py-3 text-sm font-semibold text-slate-700">
                {col.label}
              </th>
            ))}
            <th className="text-right px-4 py-3 text-sm font-semibold text-slate-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
              <td className="px-4 py-3 text-sm text-slate-600">{row.id}</td>
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-sm text-slate-800">
                  {row[col.key]}
                </td>
              ))}
              <td className="px-4 py-3 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => onEdit(row)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => onDelete(row.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
