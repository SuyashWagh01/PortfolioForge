import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, FileText, Settings, LogOut } from 'lucide-react';

const Layout = ({ children }) => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { path: '/', label: 'My Portfolios', icon: <FileText size={20} /> },
        { path: '/settings', label: 'Settings', icon: <Settings size={20} /> },
    ];

    return (
        <div className="flex min-h-screen bg-bg-light font-['Inter']">
            <aside className="w-[260px] bg-white border-r border-border-color flex flex-col fixed h-full z-10 shadow-[2px_0_10px_rgba(0,0,0,0.02)]">
                <div className="p-6 border-b border-border-color">
                    <h2 className="text-2xl font-bold text-text-primary tracking-tight">PortfolioForge</h2>
                </div>
                <nav className="flex-1 py-6 px-4 flex flex-col gap-2">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link 
                                key={item.path} 
                                to={item.path} 
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${isActive ? 'bg-accent-primary text-white shadow-[0_4px_12px_rgba(99,102,241,0.25)]' : 'text-text-secondary hover:bg-slate-50 hover:text-text-primary'}`}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
                <div className="p-6 border-t border-border-color">
                    <button 
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-text-secondary transition-all duration-200 hover:bg-red-50 hover:text-red-600 bg-transparent border-none cursor-pointer text-left" 
                        onClick={handleLogout}
                    >
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>
            <main className="flex-1 ml-[260px] flex flex-col min-h-screen">
                <header className="h-[76px] bg-[rgba(255,255,255,0.9)] backdrop-blur-md border-b border-border-color flex items-center justify-end px-8 sticky top-0 z-[5]">
                    <div className="flex items-center gap-4">
                        <span className="text-text-secondary font-medium">Welcome, <strong className="text-text-primary">{user?.firstName || 'User'}</strong></span>
                        <div className="w-[42px] h-[42px] rounded-full bg-accent-primary text-white flex items-center justify-center font-bold text-lg shadow-[0_2px_8px_rgba(99,102,241,0.3)] border-2 border-white">
                            {user?.firstName?.charAt(0).toUpperCase() || 'U'}
                        </div>
                    </div>
                </header>
                <div className="flex-1 p-8 overflow-auto animate-[fadeIn_0.4s_ease-out]">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
