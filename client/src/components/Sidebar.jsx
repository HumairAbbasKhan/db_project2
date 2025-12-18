import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Stethoscope, Calendar, FileText, CreditCard, Bed, TestTube, Pill } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
    const { user } = useAuth();
    const location = useLocation();

    const links = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'doctor', 'nurse', 'receptionist', 'patient'] },
        { name: 'Patients', path: '/patients', icon: Users, roles: ['admin', 'doctor', 'nurse', 'receptionist'] },
        { name: 'Doctors', path: '/doctors', icon: Stethoscope, roles: ['admin', 'receptionist', 'patient'] },
        { name: 'Appointments', path: '/appointments', icon: Calendar, roles: ['admin', 'doctor', 'receptionist', 'patient'] },
        { name: 'Billing', path: '/billing', icon: CreditCard, roles: ['admin', 'receptionist'] },
        { name: 'Medical Records', path: '/medical-records', icon: FileText, roles: ['admin', 'doctor', 'receptionist'] },
    ];

    return (
        <div className="h-screen w-64 bg-secondary text-white flex flex-col fixed left-0 top-0 overflow-y-auto">
            <div className="p-6 text-2xl font-bold text-primary-400">HMS Core</div>
            <nav className="flex-1 px-4 space-y-2">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-primary text-white' : 'hover:bg-slate-800 text-slate-400'}`}
                        >
                            <Icon size={20} />
                            <span>{link.name}</span>
                        </Link>
                    )
                })}
            </nav>
            <div className="p-4 border-t border-slate-700">
                <div className="text-sm text-slate-400">Logged in as</div>
                <div className="font-medium truncate">{user.name}</div>
                <div className="text-xs text-primary-400 uppercase mt-1">{user.role}</div>
            </div>
        </div>
    );
};

export default Sidebar;
