import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Pill, Search, Plus, Edit2, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';

const Pharmacy = () => {
    const [medicines, setMedicines] = useState([]);
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchMedicines();
    }, []);

    const fetchMedicines = async () => {
        try {
            const res = await api.get('/medicines');
            setMedicines(res.data);
        } catch (error) {
            console.error('Error fetching medicines:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/medicines/${editId}`, formData);
            } else {
                await api.post('/medicines', formData);
            }
            setIsModalOpen(false);
            fetchMedicines();
            setFormData({});
            setIsEditing(false);
            setEditId(null);
        } catch (error) {
            console.error('Error saving medicine:', error);
            alert('Failed to save medicine');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this medicine?')) {
            try {
                await api.delete(`/medicines/${id}`);
                fetchMedicines();
            } catch (error) {
                console.error('Error deleting:', error);
            }
        }
    };

    const openAddModal = () => {
        setFormData({});
        setIsEditing(false);
        setEditId(null);
        setIsModalOpen(true);
    };

    const openEditModal = (med) => {
        setFormData({ ...med, expiry_date: med.expiry_date ? med.expiry_date.split('T')[0] : '' });
        setEditId(med.medicine_id);
        setIsEditing(true);
        setIsModalOpen(true);
    };

    const filteredMedicines = medicines.filter(med =>
        med.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Pharmacy Inventory</h1>
                <button onClick={openAddModal} className="flex items-center gap-2 bg-primary hover:bg-teal-700 text-white px-4 py-2 rounded-lg transition-colors">
                    <Plus size={20} />
                    <span>Add Medicine</span>
                </button>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-100">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search medicines..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-primary"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <table className="w-full">
                    <thead className="bg-slate-50 text-slate-500 text-sm uppercase font-medium">
                        <tr>
                            <th className="px-6 py-4 text-left">Name</th>
                            <th className="px-6 py-4 text-left">Description</th>
                            <th className="px-6 py-4 text-left">Stock</th>
                            <th className="px-6 py-4 text-left">Price</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMedicines.map(med => (
                            <tr key={med.medicine_id} className="border-t border-slate-100">
                                <td className="px-6 py-4 font-medium text-slate-800">{med.name}</td>
                                <td className="px-6 py-4 text-slate-600">{med.description}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${med.stock < 50 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                        {med.stock} Units
                                    </span>
                                </td>
                                <td className="px-6 py-4">${parseFloat(med.price).toFixed(2)}</td>
                                <td className="px-6 py-4 text-right flex justify-end gap-2">
                                    <button onClick={() => openEditModal(med)} className="text-amber-600 hover:bg-amber-50 p-2 rounded"><Edit2 size={16} /></button>
                                    <button onClick={() => handleDelete(med.medicine_id)} className="text-red-600 hover:bg-red-50 p-2 rounded"><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={isEditing ? "Edit Medicine" : "Add Medicine"}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Name</label>
                        <input type="text" className="w-full border p-2 rounded" value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <textarea className="w-full border p-2 rounded" value={formData.description || ''} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Price</label>
                            <input type="number" step="0.01" className="w-full border p-2 rounded" value={formData.price || ''} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Stock</label>
                            <input type="number" className="w-full border p-2 rounded" value={formData.stock || ''} onChange={e => setFormData({ ...formData, stock: e.target.value })} required />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Expiry</label>
                        <input type="date" className="w-full border p-2 rounded" value={formData.expiry_date || ''} onChange={e => setFormData({ ...formData, expiry_date: e.target.value })} />
                    </div>
                    <button className="w-full bg-primary text-white py-2 rounded hover:bg-teal-700">Save</button>
                </form>
            </Modal>
        </div>
    );
};

export default Pharmacy;
