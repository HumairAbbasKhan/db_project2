import { useState, useEffect } from 'react';
import api from '../api/axios';
import { FileText, Search, Plus, Edit2, Trash2, User, Stethoscope, ClipboardList } from 'lucide-react';
import Modal from '../components/Modal';

const MedicalRecords = () => {
    const [records, setRecords] = useState([]);
    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchRecords();
        fetchOptions();
    }, []);

    const fetchRecords = async () => {
        try {
            const res = await api.get('/medical_records');
            setRecords(res.data);
        } catch (error) {
            console.error('Error fetching records:', error);
        }
    };

    const fetchOptions = async () => {
        try {
            const [pRes, dRes] = await Promise.all([
                api.get('/patients'),
                api.get('/doctors')
            ]);
            setPatients(pRes.data);
            setDoctors(dRes.data);
        } catch (error) {
            console.error('Error fetching options:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/medical_records/${editId}`, formData);
            } else {
                await api.post('/medical_records', formData);
            }
            setIsModalOpen(false);
            fetchRecords();
            setFormData({});
            setIsEditing(false);
            setEditId(null);
        } catch (error) {
            console.error('Error saving record:', error);
            alert('Failed to save record');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            try {
                await api.delete(`/medical_records/${id}`);
                fetchRecords();
            } catch (error) {
                console.error('Error deleting record:', error);
            }
        }
    };

    const openAddModal = () => {
        setFormData({});
        setIsEditing(false);
        setEditId(null);
        setIsModalOpen(true);
    };

    const openEditModal = (rec) => {
        setFormData({
            patient_id: rec.patient_id,
            doctor_id: rec.doctor_id,
            diagnosis: rec.diagnosis,
            treatment: rec.treatment
        });
        setEditId(rec.record_id);
        setIsEditing(true);
        setIsModalOpen(true);
    };

    const filteredRecords = records.filter(rec =>
        (rec.patient_name || '').toLowerCase().includes(search.toLowerCase()) ||
        (rec.diagnosis || '').toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Medical Records</h1>
                <button onClick={openAddModal} className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                    <Plus size={20} />
                    <span>Add Record</span>
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search by patient or diagnosis..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-primary"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <table className="w-full">
                    <thead className="bg-slate-50 text-slate-500 text-sm uppercase font-medium">
                        <tr>
                            <th className="px-6 py-4 text-left">Patient</th>
                            <th className="px-6 py-4 text-left">Doctor</th>
                            <th className="px-6 py-4 text-left">Diagnosis</th>
                            <th className="px-6 py-4 text-left">Treatment</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredRecords.map(rec => (
                            <tr key={rec.record_id} className="border-t border-slate-100 font-medium">
                                <td className="px-6 py-4 flex items-center gap-3">
                                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                        <User size={20} />
                                    </div>
                                    <div className="text-slate-800">{rec.patient_name}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-slate-600">
                                        <Stethoscope size={16} />
                                        Dr. {rec.doctor_name}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-slate-800">
                                        <ClipboardList size={16} className="text-slate-400" />
                                        {rec.diagnosis}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">{rec.treatment}</td>
                                <td className="px-6 py-4 text-right flex justify-end gap-2">
                                    <button onClick={() => openEditModal(rec)} className="p-2 text-amber-600 hover:bg-amber-50 rounded"><Edit2 size={16} /></button>
                                    <button onClick={() => handleDelete(rec.record_id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                        {filteredRecords.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-8 text-slate-500">No medical records found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={isEditing ? "Edit Medical Record" : "Add Medical Record"}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Patient</label>
                        <select
                            className="border p-2 rounded w-full"
                            value={formData.patient_id || ''}
                            onChange={e => setFormData({ ...formData, patient_id: e.target.value })}
                            required
                        >
                            <option value="">Select Patient</option>
                            {patients.map(p => (
                                <option key={p.patient_id} value={p.patient_id}>{p.full_name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Doctor</label>
                        <select
                            className="border p-2 rounded w-full"
                            value={formData.doctor_id || ''}
                            onChange={e => setFormData({ ...formData, doctor_id: e.target.value })}
                            required
                        >
                            <option value="">Select Doctor</option>
                            {doctors.map(d => (
                                <option key={d.doctor_id} value={d.doctor_id}>{d.full_name} ({d.specialization})</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Diagnosis</label>
                        <input
                            type="text"
                            className="border p-2 rounded w-full"
                            value={formData.diagnosis || ''}
                            onChange={e => setFormData({ ...formData, diagnosis: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Treatment</label>
                        <textarea
                            className="border p-2 rounded w-full"
                            rows="3"
                            value={formData.treatment || ''}
                            onChange={e => setFormData({ ...formData, treatment: e.target.value })}
                        ></textarea>
                    </div>

                    <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-700">Save Record</button>
                </form>
            </Modal>
        </div>
    );
};

export default MedicalRecords;
