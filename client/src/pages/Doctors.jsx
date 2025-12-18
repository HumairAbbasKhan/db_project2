import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const { data } = await api.get('/doctors');
            setDoctors(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/doctors/${editId}`, formData);
            } else {
                await api.post('/doctors', formData);
            }
            setIsModalOpen(false);
            fetchDoctors();
            setFormData({});
            setIsEditing(false);
            setEditId(null);
        } catch (error) {
            console.error(error);
            alert('Error saving doctor');
        }
    };

    const handleEdit = (doc) => {
        setFormData({
            full_name: doc.full_name,
            email: doc.email,
            phone: doc.phone,
            specialization: doc.specialization,
            qualification: doc.qualification,
            room_no: doc.room_no
        });
        setEditId(doc.doctor_id);
        setIsEditing(true);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this doctor?')) {
            try {
                await api.delete(`/doctors/${id}`);
                fetchDoctors();
            } catch (error) {
                console.error(error);
            }
        }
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
                <h1 className="text-3xl font-bold text-slate-800">Manage Doctors</h1>
                <button onClick={openAddModal} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
                    <Plus size={20} />
                    Add Doctor
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {doctors.map(doc => (
                    <div key={doc.doctor_id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative group">
                        <div className="flex items-start gap-4">
                            <div className="w-16 h-16 bg-slate-200 rounded-full flex-shrink-0 flex items-center justify-center text-xl font-bold text-slate-500">
                                Dr
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800">{doc.full_name}</h3>
                                <p className="text-primary font-medium">{doc.specialization}</p>
                                <div className="text-sm text-slate-500 mt-2">
                                    <p>{doc.qualification}</p>
                                    <p>Room: {doc.room_no}</p>
                                    <p>{doc.email}</p>
                                    <p>{doc.phone}</p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleEdit(doc)} className="p-2 bg-amber-100 text-amber-600 rounded-lg hover:bg-amber-200"><Edit2 size={16} /></button>
                            <button onClick={() => handleDelete(doc.doctor_id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"><Trash2 size={16} /></button>
                        </div>
                    </div>
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={isEditing ? "Edit Doctor" : "Add New Doctor"}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input placeholder="Full Name" className="border p-2 rounded w-full" value={formData.full_name || ''} onChange={e => setFormData({ ...formData, full_name: e.target.value })} required />
                    <div className="grid grid-cols-2 gap-4">
                        <input placeholder="Email" type="email" className="border p-2 rounded w-full" value={formData.email || ''} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                        <input placeholder="Phone" className="border p-2 rounded w-full" value={formData.phone || ''} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <input placeholder="Specialization" className="border p-2 rounded w-full" value={formData.specialization || ''} onChange={e => setFormData({ ...formData, specialization: e.target.value })} />
                        <input placeholder="Qualification" className="border p-2 rounded w-full" value={formData.qualification || ''} onChange={e => setFormData({ ...formData, qualification: e.target.value })} />
                    </div>
                    <input placeholder="Room Number" className="border p-2 rounded w-full" value={formData.room_no || ''} onChange={e => setFormData({ ...formData, room_no: e.target.value })} />
                    <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg hover:bg-teal-700">Save Doctor</button>
                </form>
            </Modal>
        </div>
    );
};

export default Doctors;
