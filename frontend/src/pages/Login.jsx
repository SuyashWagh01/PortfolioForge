import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { LogIn } from 'lucide-react';
import Button from '../components/Button';

const Login = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        
        try {
            const response = await api.post('/auth/login', credentials);
            login(response.data.accessToken);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to login. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-[420px] p-10 bg-[rgba(255,255,255,0.8)] backdrop-blur-md border border-border-color rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
                <div className="text-center mb-8 flex flex-col items-center">
                    <LogIn size={40} className="text-accent-primary mb-4" />
                    <h2 className="text-2xl font-semibold mb-2">Welcome Back</h2>
                    <p className="text-text-secondary text-sm">Sign in to continue to PortfolioForge</p>
                </div>
                
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-text-secondary">Email</label>
                        <input 
                            type="email" 
                            name="email" 
                            value={credentials.email} 
                            onChange={handleChange} 
                            placeholder="Enter your email"
                            required
                            className="w-full px-4 py-3 bg-[rgba(255,255,255,0.9)] border border-border-color rounded-lg text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent-primary focus:shadow-[0_0_0_2px_rgba(99,102,241,0.2)]"
                        />
                    </div>
                    
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-text-secondary">Password</label>
                        <input 
                            type="password" 
                            name="password" 
                            value={credentials.password} 
                            onChange={handleChange} 
                            placeholder="Enter your password"
                            required
                            className="w-full px-4 py-3 bg-[rgba(255,255,255,0.9)] border border-border-color rounded-lg text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent-primary focus:shadow-[0_0_0_2px_rgba(99,102,241,0.2)]"
                        />
                    </div>
                    
                    {error && <div className="text-red-500 text-sm mt-1">{error}</div>}
                    
                    <Button type="submit" disabled={loading} className="w-full mt-2">
                        {loading ? 'Signing in...' : 'Sign In'}
                    </Button>
                </form>
                
                <div className="text-center mt-6 text-sm text-text-secondary">
                    <p>Don't have an account? <Link to="/register" className="text-accent-primary font-medium hover:text-text-primary transition-colors">Register here</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;
