import { useState, useEffect } from 'react';
import api from '../api/axios';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Printer, Plus, Trash2 } from 'lucide-react';
import Modal from '../components/Modal';

const Billing = () => {
    const [bills, setBills] = useState([]);
    const [patients, setPatients] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({});

    useEffect(() => {
        fetchBills();
        fetchPatients();
    }, []);

    const fetchBills = async () => {
        try {
            const res = await api.get('/billing');
            setBills(res.data);
        } catch (error) {
            console.error('Error fetching bills:', error);
        }
    };

    const fetchPatients = async () => {
        try {
            const res = await api.get('/patients');
            setPatients(res.data);
        } catch (error) {
            console.error('Error fetching patients:', error);
        }
    };

    const handleCreateBill = async (e) => {
        e.preventDefault();
        try {
            await api.post('/billing', formData);
            setIsModalOpen(false);
            fetchBills();
            setFormData({});
        } catch (error) {
            console.error('Error creating bill:', error);
        }
    };

    const handleUpdateStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'Unpaid' ? 'Paid' : 'Unpaid';
        try {
            await api.put(`/billing/${id}`, { status: newStatus });
            fetchBills();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this invoice?')) {
            try {
                await api.delete(`/billing/${id}`);
                fetchBills();
            } catch (error) {
                console.error('Error deleting:', error);
            }
        }
    };

    const handleDownload = (bill) => {
        const doc = new jsPDF();
        doc.text('Invoice', 14, 20);
        doc.text(`ID: #${bill.bill_id}`, 14, 30);
        doc.text(`Patient: ${bill.patient_name || 'Unknown'}`, 14, 40);
        doc.text(`Amount: $${bill.total_amount}`, 14, 50);
        doc.save(`invoice-${bill.bill_id}.pdf`);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-800">Billing</h1>
                <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-primary hover:bg-teal-700 text-white px-4 py-2 rounded-lg transition-colors">
                    <Plus size={20} />
                    <span>Create Invoice</span>
                </button>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-slate-50 text-slate-500 text-sm uppercase font-medium">
                        <tr>
                            <th className="px-6 py-4 text-left">ID</th>
                            <th className="px-6 py-4 text-left">Patient</th>
                            <th className="px-6 py-4 text-left">Amount</th>
                            <th className="px-6 py-4 text-left">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bills.map(bill => (
                            <tr key={bill.bill_id} className="border-t border-slate-100">
                                <td className="px-6 py-4">#{bill.bill_id}</td>
                                <td className="px-6 py-4">{bill.patient_name}</td>
                                <td className="px-6 py-4 font-medium">${parseFloat(bill.total_amount).toFixed(2)}</td>
                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => handleUpdateStatus(bill.bill_id, bill.status)}
                                        className={`px-3 py-1 rounded-full text-xs font-bold ${bill.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                                    >
                                        {bill.status}
                                    </button>
                                </td>
                                <td className="px-6 py-4 text-right flex justify-end gap-2">
                                    <button onClick={() => handleDownload(bill)} className="text-slate-600 hover:bg-slate-100 p-2 rounded"><Printer size={16} /></button>
                                    <button onClick={() => handleDelete(bill.bill_id)} className="text-red-600 hover:bg-red-50 p-2 rounded"><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Invoice">
                <form onSubmit={handleCreateBill} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Patient</label>
                        <select className="w-full border p-2 rounded" onChange={e => setFormData({ ...formData, patient_id: e.target.value })} required>
                            <option value="">Select Patient</option>
                            {patients.map(p => <option key={p.patient_id} value={p.patient_id}>{p.full_name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Amount</label>
                        <input type="number" step="0.01" className="w-full border p-2 rounded" onChange={e => setFormData({ ...formData, total_amount: e.target.value })} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Status</label>
                        <select className="w-full border p-2 rounded" onChange={e => setFormData({ ...formData, status: e.target.value })}>
                            <option value="Unpaid">Unpaid</option>
                            <option value="Paid">Paid</option>
                        </select>
                    </div>
                    <button className="w-full bg-primary text-white py-2 rounded hover:bg-teal-700">Create</button>
                </form>
            </Modal>
        </div>
    );
};

export default Billing;
