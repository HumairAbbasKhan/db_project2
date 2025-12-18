import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await login(formData.username, formData.password);
        if (res.success) {
            navigate('/dashboard');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-primary text-white">
            <div className="w-full max-w-md p-8 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/10 shadow-2xl">
                <div className="flex flex-col items-center mb-8">
                    <div className="bg-primary p-3 rounded-full mb-4 shadow-lg shadow-primary/30">
                        <Activity size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-bold">Welcome Back</h1>
                    <p className="text-slate-300">Sign in to HMS Portal</p>
                </div>

                {error && <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Username</label>
                        <input
                            type="text"
                            className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary text-white placeholder-slate-500 transition-all"
                            placeholder="Enter username"
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full bg-slate-900/50 border border-slate-700/50 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary text-white placeholder-slate-500 transition-all"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>
                    <button type="submit" className="w-full py-3 bg-primary hover:bg-teal-600 rounded-lg font-bold shadow-lg shadow-primary/20 transition-all transform hover:scale-[1.02]">
                        Sign In
                    </button>
                </form>
                <div className="mt-6 text-center text-sm text-slate-400">
                    <p>Demo Admin: admin / password123</p>
                    <p>Demo Doctor: doc_smith / password123</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
