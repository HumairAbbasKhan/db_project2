import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const Layout = () => {
    const { logout } = useAuth();

    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar />
            <div className="flex-1 ml-64 flex flex-col">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-end px-8 sticky top-0 z-10 shadow-sm">
                    <button onClick={logout} className="flex items-center gap-2 text-slate-600 hover:text-red-500 transition-colors">
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </header>
                <main className="flex-1 p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
