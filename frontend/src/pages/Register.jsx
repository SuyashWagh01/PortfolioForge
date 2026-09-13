import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { UserPlus } from 'lucide-react';
import Button from '../components/Button';

const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        firstName: '',
        lastName: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        
        try {
            await api.post('/users/register', formData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-[500px] p-10 bg-[rgba(255,255,255,0.8)] backdrop-blur-md border border-border-color rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
                <div className="text-center mb-8 flex flex-col items-center">
                    <UserPlus size={40} className="text-accent-primary mb-4" />
                    <h2 className="text-2xl font-semibold mb-2">Create an Account</h2>
                    <p className="text-text-secondary text-sm">Join PortfolioForge to build your portfolio</p>
                </div>
                
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-text-secondary">First Name</label>
                            <input 
                                type="text" 
                                name="firstName" 
                                value={formData.firstName} 
                                onChange={handleChange} 
                                placeholder="First Name"
                                className="w-full px-4 py-3 bg-[rgba(255,255,255,0.9)] border border-border-color rounded-lg text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent-primary focus:shadow-[0_0_0_2px_rgba(99,102,241,0.2)]" 
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-text-secondary">Last Name</label>
                            <input 
                                type="text" 
                                name="lastName" 
                                value={formData.lastName} 
                                onChange={handleChange} 
                                placeholder="Last Name"
                                className="w-full px-4 py-3 bg-[rgba(255,255,255,0.9)] border border-border-color rounded-lg text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent-primary focus:shadow-[0_0_0_2px_rgba(99,102,241,0.2)]" 
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-text-secondary">Email *</label>
                        <input 
                            type="email" 
                            name="email" 
                            value={formData.email} 
                            onChange={handleChange} 
                            placeholder="Enter your email" 
                            required 
                            className="w-full px-4 py-3 bg-[rgba(255,255,255,0.9)] border border-border-color rounded-lg text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent-primary focus:shadow-[0_0_0_2px_rgba(99,102,241,0.2)]"
                        />
                    </div>
                    
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-text-secondary">Password *</label>
                        <input 
                            type="password" 
                            name="password" 
                            value={formData.password} 
                            onChange={handleChange} 
                            placeholder="Create a password" 
                            required 
                            className="w-full px-4 py-3 bg-[rgba(255,255,255,0.9)] border border-border-color rounded-lg text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent-primary focus:shadow-[0_0_0_2px_rgba(99,102,241,0.2)]"
                        />
                    </div>
                    
                    {error && <div className="text-red-500 text-sm mt-1">{error}</div>}
                    
                    <Button type="submit" disabled={loading} className="w-full mt-2">
                        {loading ? 'Creating Account...' : 'Register'}
                    </Button>
                </form>
                
                <div className="text-center mt-6 text-sm text-text-secondary">
                    <p>Already have an account? <Link to="/login" className="text-accent-primary font-medium hover:text-text-primary transition-colors">Sign in</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
