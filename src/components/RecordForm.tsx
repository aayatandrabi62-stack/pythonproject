import { useState, useEffect } from 'react';
import { ModuleConfig } from '../config/modules';

interface RecordFormProps {
  module: ModuleConfig;
  record?: any;
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

export default function RecordForm({ module, record, onSubmit, onCancel }: RecordFormProps) {
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    if (record) {
      const data: any = {};
      module.fields.forEach((field) => {
        data[field.key] = record[field.key] || '';
      });
      setFormData(data);
    } else {
      const data: any = {};
      module.fields.forEach((field) => {
        data[field.key] = '';
      });
      setFormData(data);
    }
  }, [record, module]);

  const handleChange = (key: string, value: string) => {
    setFormData({ ...formData, [key]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const processedData: any = {};

    module.fields.forEach((field) => {
      const value = formData[field.key];
      if (field.type === 'number') {
        processedData[field.key] = value ? parseFloat(value) : 0;
      } else {
        processedData[field.key] = value;
      }
    });

    onSubmit(processedData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {module.fields.map((field) => (
        <div key={field.key}>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            {field.label}
          </label>
          <input
            type={field.type}
            value={formData[field.key] || ''}
            onChange={(e) => handleChange(field.key, e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
      ))}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          {record ? 'Update' : 'Add'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-slate-200 text-slate-700 py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors font-medium"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
