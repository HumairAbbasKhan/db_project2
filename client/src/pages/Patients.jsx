import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';

const Patients = () => {
    const [patients, setPatients] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        try {
            const { data } = await api.get('/patients');
            setPatients(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/patients/${editId}`, formData);
            } else {
                await api.post('/patients', formData);
            }
            setIsModalOpen(false);
            fetchPatients();
            setFormData({});
            setIsEditing(false);
            setEditId(null);
        } catch (error) {
            console.error(error);
            alert('Error saving patient');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await api.delete(`/patients/${id}`);
                fetchPatients();
            } catch (error) {
                console.error(error);
            }
        }
    };

    const handleEdit = (p) => {
        setFormData({
            full_name: p.full_name,
            date_of_birth: new Date(p.date_of_birth).toISOString().split('T')[0],
            gender: p.gender,
            phone: p.phone,
            address: p.address,
            blood_group: p.blood_group,
            emergency_contact: p.emergency_contact
        });
        setEditId(p.patient_id);
        setIsEditing(true);
        setIsModalOpen(true);
    };

    const openAddModal = () => {
        setFormData({});
        setIsEditing(false);
        setEditId(null);
        setIsModalOpen(true);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-slate-800">Patients</h1>
                <button onClick={openAddModal} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
                    <Plus size={20} />
                    Add Patient
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-slate-50 text-slate-500 text-sm uppercase font-medium">
                        <tr>
                            <th className="px-6 py-4 text-left">Full Name</th>
                            <th className="px-6 py-4 text-left">Age/Gender</th>
                            <th className="px-6 py-4 text-left">Contact</th>
                            <th className="px-6 py-4 text-left">Blood Group</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patients.map((p) => (
                            <tr key={p.patient_id} className="border-t border-slate-100 hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4 font-medium text-slate-800">{p.full_name}</td>
                                <td className="px-6 py-4 text-slate-600">{p.gender}, {p.date_of_birth ? new Date().getFullYear() - new Date(p.date_of_birth).getFullYear() : 'N/A'}y</td>
                                <td className="px-6 py-4 text-slate-600">{p.phone}</td>
                                <td className="px-6 py-4"><span className="px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-600">{p.blood_group}</span></td>
                                <td className="px-6 py-4 text-right flex justify-end gap-2">
                                    <button onClick={() => handleEdit(p)} className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg"><Edit2 size={18} /></button>
                                    <button onClick={() => handleDelete(p.patient_id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={isEditing ? "Edit Patient" : "Add Patient"}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input placeholder="Full Name" className="border p-2 rounded w-full" value={formData.full_name || ''} onChange={e => setFormData({ ...formData, full_name: e.target.value })} required />
                    <div className="grid grid-cols-2 gap-4">
                        <input type="date" className="border p-2 rounded" value={formData.date_of_birth || ''} onChange={e => setFormData({ ...formData, date_of_birth: e.target.value })} required />
                        <select className="border p-2 rounded" value={formData.gender || ''} onChange={e => setFormData({ ...formData, gender: e.target.value })} required>
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <input placeholder="Phone" className="border p-2 rounded w-full" value={formData.phone || ''} onChange={e => setFormData({ ...formData, phone: e.target.value })} required />
                    <input placeholder="Blood Group" className="border p-2 rounded w-full" value={formData.blood_group || ''} onChange={e => setFormData({ ...formData, blood_group: e.target.value })} />
                    <input placeholder="Emergency Contact" className="border p-2 rounded w-full" value={formData.emergency_contact || ''} onChange={e => setFormData({ ...formData, emergency_contact: e.target.value })} />
                    <textarea placeholder="Address" className="border p-2 rounded w-full" rows="2" value={formData.address || ''} onChange={e => setFormData({ ...formData, address: e.target.value })}></textarea>
                    <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg hover:bg-teal-700">Save Patient</button>
                </form>
            </Modal>
        </div>
    );
};

export default Patients;
