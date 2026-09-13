import React, { useContext, useState } from 'react';
import Button from '../Button';
import { Save, Sparkles } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import subscriptionService from '../../services/subscriptionService';

const BasicInfoTab = ({ formData, handleChange, handleSubmit, saving, error }) => {
    const { user, updateUserInContext } = useContext(AuthContext);
    const isPremium = user?.premium || false;
    const [isUpgrading, setIsUpgrading] = useState(false);

    const loadRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handleUpgrade = async () => {
        try {
            setIsUpgrading(true);
            const res = await loadRazorpay();
            if (!res) {
                alert('Razorpay SDK failed to load. Are you online?');
                return;
            }

            const orderResponse = await subscriptionService.createOrder();
            
            if (!orderResponse.success) {
                alert(orderResponse.message);
                return;
            }

            const { orderId, amount, currency } = orderResponse.data;

            const options = {
                key: 'rzp_test_TbZCmDyTr4Odoz', // Hardcoded as requested
                amount: amount,
                currency: currency,
                name: 'PortfolioForge',
                description: 'Upgrade to Pro',
                order_id: orderId,
                handler: async function (response) {
                    try {
                        const verifyRes = await subscriptionService.verifyPayment({
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature
                        });
                        
                        if (verifyRes.success) {
                            updateUserInContext({ ...user, premium: true });
                            alert("Successfully upgraded to Pro!");
                        } else {
                            alert("Verification failed: " + verifyRes.message);
                        }
                    } catch (err) {
                        alert("Payment verification error.");
                    }
                },
                prefill: {
                    name: user.firstName + ' ' + user.lastName,
                    email: user.email,
                },
                theme: {
                    color: '#4f46e5'
                }
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();
            
        } catch (error) {
            console.error(error);
            alert('Could not initiate payment.');
        } finally {
            setIsUpgrading(false);
        }
    };

    const inputClass = "w-full px-4 py-3 bg-[rgba(255,255,255,0.9)] border border-border-color rounded-lg text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent-primary focus:shadow-[0_0_0_2px_rgba(99,102,241,0.2)] placeholder:text-slate-400";
    const labelClass = "text-sm font-medium text-text-secondary mb-1";
    
    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {error && <div className="text-red-500 text-sm mt-1">{error}</div>}
            <div className="flex flex-col gap-1">
                <label htmlFor="title" className={labelClass}>Portfolio Title *</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g., Jane Doe - Software Engineer"
                    required
                    className={inputClass}
                />
            </div>
            
            <div className="flex flex-col gap-1">
                <label htmlFor="slug" className={labelClass}>Custom URL Slug (must be unique) *</label>
                <input
                    type="text"
                    id="slug"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    placeholder="e.g., jane-doe"
                    required
                    className={inputClass}
                />
            </div>
            
            <div className="flex flex-col gap-1">
                <label htmlFor="description" className={labelClass}>Professional Bio</label>
                <textarea
                    id="description"
                    name="description"
                    value={formData.description || ''}
                    onChange={handleChange}
                    placeholder="Write a short summary about yourself..."
                    rows="5"
                    className={inputClass}
                ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                    <label htmlFor="githubUrl" className={labelClass}>GitHub URL</label>
                    <input type="url" id="githubUrl" name="githubUrl" value={formData.githubUrl || ''} onChange={handleChange} placeholder="https://github.com/..." className={inputClass} />
                </div>
                <div className="flex flex-col gap-1">
                    <label htmlFor="linkedinUrl" className={labelClass}>LinkedIn URL</label>
                    <input type="url" id="linkedinUrl" name="linkedinUrl" value={formData.linkedinUrl || ''} onChange={handleChange} placeholder="https://linkedin.com/in/..." className={inputClass} />
                </div>
            </div>

            <div className="flex flex-col gap-1">
                <label htmlFor="leetcodeUrl" className={labelClass}>LeetCode URL</label>
                <input type="url" id="leetcodeUrl" name="leetcodeUrl" value={formData.leetcodeUrl || ''} onChange={handleChange} placeholder="https://leetcode.com/..." className={inputClass} />
            </div>

            <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center">
                    <label className="text-sm font-semibold text-slate-800">Portfolio Template</label>
                    {!isPremium && (
                        <div className="flex gap-2">
                            <button 
                                type="button" 
                                onClick={async () => {
                                    setIsUpgrading(true);
                                    try {
                                        const res = await subscriptionService.mockUpgrade();
                                        if (res.success) {
                                            updateUserInContext({ ...user, premium: true });
                                            alert("Developer Mock Upgrade Successful!");
                                        } else {
                                            alert("Mock upgrade failed: " + res.message);
                                        }
                                    } catch (err) {
                                        alert("Mock upgrade failed");
                                    } finally {
                                        setIsUpgrading(false);
                                    }
                                }}
                                disabled={isUpgrading}
                                className="text-xs text-slate-600 font-semibold bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full border border-slate-200 transition-colors shadow-sm"
                            >
                                Bypass Payment (Dev)
                            </button>
                            <button 
                                type="button" 
                                onClick={handleUpgrade}
                                disabled={isUpgrading}
                                className="text-xs text-indigo-700 font-semibold bg-indigo-50 hover:bg-indigo-100 px-4 py-1.5 rounded-full border border-indigo-200 transition-colors flex items-center gap-1 shadow-sm"
                            >
                                <Sparkles size={14} className="text-indigo-600" />
                                {isUpgrading ? 'Loading...' : 'Upgrade to Pro'}
                            </button>
                        </div>
                    )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { id: 'default', name: 'Default Modern', type: 'free', image: '/templates/default.jpg' },
                        { id: 'minimalist', name: 'Minimalist Dark', type: 'free', image: '/templates/minimalist.jpg' },
                        { id: 'premium-glass', name: 'Glassmorphism UI', type: 'premium', image: '/templates/premium-glass.jpg' }
                    ].map(template => {
                        const isSelected = formData.theme === template.id;
                        const isDisabled = template.type === 'premium' && !isPremium;
                        
                        return (
                            <div 
                                key={template.id}
                                onClick={() => {
                                    if (!isDisabled) {
                                        handleChange({ target: { name: 'theme', value: template.id } });
                                    }
                                }}
                                className={`relative rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                                    isDisabled ? 'opacity-60 cursor-not-allowed border-slate-200 bg-slate-100' : 'cursor-pointer hover:shadow-lg hover:-translate-y-1 bg-white'
                                } ${isSelected ? 'border-indigo-600 shadow-md' : 'border-slate-200 hover:border-indigo-300'}`}
                            >
                                <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                                    <img src={template.image} alt={template.name} className="w-full h-full object-cover object-top" />
                                    {isDisabled && (
                                        <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center backdrop-blur-[2px]">
                                            <div className="bg-slate-900/80 text-white p-3 rounded-full shadow-xl">
                                                🔒
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="p-4 border-t border-slate-100">
                                    <div className="flex justify-between items-center mb-1">
                                        <h4 className="font-semibold text-slate-800">{template.name}</h4>
                                        {isSelected && <div className="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] text-white font-bold">✓</div>}
                                    </div>
                                    <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${template.type === 'premium' ? 'bg-fuchsia-100 text-fuchsia-700' : 'bg-slate-100 text-slate-600'}`}>
                                        {template.type === 'premium' ? 'PREMIUM' : 'FREE'}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="mt-4 flex justify-end">
                <Button type="submit" disabled={saving}>
                    <Save size={18} />
                    {saving ? 'Saving...' : 'Save Basic Info'}
                </Button>
            </div>
        </form>
    );
};

export default BasicInfoTab;
