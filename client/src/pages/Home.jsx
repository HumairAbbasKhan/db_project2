import { Link } from 'react-router-dom';
import { Activity, Heart, Shield, Clock, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
            {/* Navbar */}
            <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <div className="bg-primary p-2 rounded-lg">
                                <Activity size={24} className="text-white" />
                            </div>
                            <span className="text-xl font-bold text-slate-900">HMS Core</span>
                        </div>
                        <div className="flex gap-4">
                            <Link to="/login" className="px-4 py-2 text-slate-600 hover:text-primary font-medium transition-colors">
                                Login
                            </Link>
                            <Link to="/login" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-teal-700 transition-colors font-medium shadow-lg shadow-primary/20">
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative pt-16 pb-32 flex content-center items-center justify-center min-h-[75vh]">
                <div className="absolute top-0 w-full h-full bg-center bg-cover" style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1538108149393-fbbd81897a8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')"
                }}>
                    <span id="blackOverlay" className="w-full h-full absolute opacity-50 bg-slate-900"></span>
                </div>
                <div className="container relative mx-auto">
                    <div className="items-center flex flex-wrap">
                        <div className="w-full lg:w-6/12 px-4 ml-auto mr-auto text-center">
                            <div className="pr-12">
                                <h1 className="text-white font-bold text-5xl">
                                    Your Health, Our Priority.
                                </h1>
                                <p className="mt-4 text-lg text-slate-200">
                                    Advanced Hospital Management System designed for modern healthcare facilities. Streamline operations, enhance patient care, and manage resources efficiently.
                                </p>
                                <div className="mt-8">
                                    <Link to="/login" className="inline-flex items-center gap-2 px-8 py-3 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-100 transition-all transform hover:scale-105 shadow-xl">
                                        <span>Access Portal</span>
                                        <ArrowRight size={20} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <section className="pb-20 bg-slate-100 -mt-24">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap">
                        <div className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
                            <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg border border-slate-100">
                                <div className="px-4 py-5 flex-auto">
                                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-red-400">
                                        <Heart size={24} />
                                    </div>
                                    <h6 className="text-xl font-semibold">Patient Care</h6>
                                    <p className="mt-2 mb-4 text-slate-500">
                                        Comprehensive patient records, medical history tracking, and personalized care plans.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="w-full md:w-4/12 px-4 text-center">
                            <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg border border-slate-100 mt-0 sm:-mt-6">
                                <div className="px-4 py-5 flex-auto">
                                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-blue-400">
                                        <Shield size={24} />
                                    </div>
                                    <h6 className="text-xl font-semibold">Secure Data</h6>
                                    <p className="mt-2 mb-4 text-slate-500">
                                        Enterprise-grade security for sensitive medical data with role-based access control.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 w-full md:w-4/12 px-4 text-center">
                            <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-lg border border-slate-100">
                                <div className="px-4 py-5 flex-auto">
                                    <div className="text-white p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-emerald-400">
                                        <Clock size={24} />
                                    </div>
                                    <h6 className="text-xl font-semibold">24/7 Support</h6>
                                    <p className="mt-2 mb-4 text-slate-500">
                                        Round-the-clock availability for emergency services and appointment scheduling.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-8">
                <div className="container mx-auto px-4 text-center">
                    <p>© 2024 HMS Core. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;
