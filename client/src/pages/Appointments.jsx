import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';

const Appointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [patients, setPatients] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [apptRes, docRes, patRes] = await Promise.all([
                api.get('/appointments'),
                api.get('/doctors'),
                api.get('/patients')
            ]);
            setAppointments(apptRes.data);
            setDoctors(docRes.data);
            setPatients(patRes.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/appointments/${editId}`, formData);
            } else {
                await api.post('/appointments', formData);
            }
            setIsModalOpen(false);
            fetchData(); // Refresh all to be safe
            setFormData({});
            setIsEditing(false);
            setEditId(null);
        } catch (error) {
            console.error(error);
            alert('Error saving appointment');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Cancel this appointment?')) {
            try {
                await api.delete(`/appointments/${id}`);
                fetchData();
            } catch (error) {
                console.error(error);
            }
        }
    };

    const handleEdit = (appt) => {
        setFormData({
            patient_id: appt.patient_id,
            doctor_id: appt.doctor_id,
            appointment_date: new Date(appt.appointment_date).toISOString().slice(0, 16), // Format for datetime-local
            status: appt.status,
            notes: appt.notes
        });
        setEditId(appt.appointment_id);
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
                <h1 className="text-3xl font-bold text-slate-800">Appointments</h1>
                <button onClick={openAddModal} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
                    <Plus size={20} />
                    Book Appointment
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-slate-50 text-slate-500 text-sm uppercase font-medium">
                        <tr>
                            <th className="px-6 py-4 text-left">Date & Time</th>
                            <th className="px-6 py-4 text-left">Patient</th>
                            <th className="px-6 py-4 text-left">Doctor</th>
                            <th className="px-6 py-4 text-left">Status</th>
                            <th className="px-6 py-4 text-left">Notes</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((appt) => (
                            <tr key={appt.appointment_id} className="border-t border-slate-100 hover:bg-slate-50/50">
                                <td className="px-6 py-4 text-slate-800 font-medium">
                                    {new Date(appt.appointment_date).toLocaleString()}
                                </td>
                                <td className="px-6 py-4 text-slate-600">{appt.patient_name}</td>
                                <td className="px-6 py-4 text-slate-600">
                                    Dr. {appt.doctor_name} <span className="text-xs text-slate-400 block">{appt.specialization}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold 
                    ${appt.status === 'scheduled' ? 'bg-blue-100 text-blue-600' :
                                            appt.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                        {appt.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-500 text-sm">{appt.notes}</td>
                                <td className="px-6 py-4 text-right flex justify-end gap-2">
                                    <button onClick={() => handleEdit(appt)} className="p-2 text-amber-600 hover:bg-amber-50 rounded"><Edit2 size={16} /></button>
                                    <button onClick={() => handleDelete(appt.appointment_id)} className="p-2 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={isEditing ? "Edit Appointment" : "Book Appointment"}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Patient</label>
                            <select className="border p-2 rounded w-full" value={formData.patient_id || ''} onChange={e => setFormData({ ...formData, patient_id: e.target.value })} required disabled={isEditing}>
                                <option value="">Select Patient</option>
                                {patients.map(p => <option key={p.patient_id} value={p.patient_id}>{p.full_name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Doctor</label>
                            <select className="border p-2 rounded w-full" value={formData.doctor_id || ''} onChange={e => setFormData({ ...formData, doctor_id: e.target.value })} required disabled={isEditing}>
                                <option value="">Select Doctor</option>
                                {doctors.map(d => <option key={d.doctor_id} value={d.doctor_id}>Dr. {d.full_name} ({d.specialization})</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Date & Time</label>
                        <input type="datetime-local" className="border p-2 rounded w-full" value={formData.appointment_date || ''} onChange={e => setFormData({ ...formData, appointment_date: e.target.value })} required />
                    </div>
                    {isEditing && (
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                            <select className="border p-2 rounded w-full" value={formData.status || ''} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                                <option value="scheduled">Scheduled</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                    )}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
                        <textarea className="border p-2 rounded w-full" rows="3" value={formData.notes || ''} onChange={e => setFormData({ ...formData, notes: e.target.value })}></textarea>
                    </div>
                    <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg hover:bg-teal-700">Save Appointment</button>
                </form>
            </Modal>
        </div>
    );
};

export default Appointments;
