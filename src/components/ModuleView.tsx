import { useState, useEffect } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { ModuleConfig } from '../config/modules';
import { api } from '../services/api';
import DataTable from './DataTable';
import Modal from './Modal';
import RecordForm from './RecordForm';
import HomePage from "./home/HomePage";
import ExplorePage from "./explore/ExplorePage";




interface ModuleViewProps {
  module: ModuleConfig;
}

export default function ModuleView({ module }: ModuleViewProps) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any>(null);

  if (module.id === "home") {
    return <HomePage />;
  }
  if (module.id === "explore") {
  return <ExplorePage />;
}

  const loadData = async () => {
    try {
      setLoading(true);
      const records = await api.getAll(module.id);
      setData(records);
    } catch (error) {
      console.error('Error loading data:', error);
      alert('Failed to load data. Make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [module.id]);

  const handleAdd = () => {
    setEditingRecord(null);
    setIsModalOpen(true);
  };

  const handleEdit = (record: any) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this record?')) return;

    try {
      await api.delete(module.id, id);
      await loadData();
    } catch (error) {
      console.error('Error deleting record:', error);
      alert('Failed to delete record');
    }
  };

  const handleSubmit = async (formData: any) => {
    try {
      if (editingRecord) {
        await api.update(module.id, editingRecord.id, formData);
      } else {
        await api.create(module.id, formData);
      }
      setIsModalOpen(false);
      await loadData();
    } catch (error) {
      console.error('Error saving record:', error);
      alert('Failed to save record');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-600">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">{module.label}</h2>
        <div className="flex gap-3">
          <button
            onClick={loadData}
            className="flex items-center gap-2 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
          >
            <RefreshCw size={18} />
            Refresh
          </button>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} />
            Add New
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200">
        <DataTable
          data={data}
          columns={module.fields}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingRecord ? `Edit ${module.label}` : `Add ${module.label}`}
      >
        <RecordForm
          module={module}
          record={editingRecord}
          onSubmit={handleSubmit}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
