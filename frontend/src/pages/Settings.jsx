import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import Card from '../components/Card';
import Button from '../components/Button';
import userService from '../services/userService';

const Settings = () => {
    const { user, updateUserInContext, logout } = useContext(AuthContext);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        firstName: user?.firstName || '',
        lastName: user?.lastName || ''
    });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        setSuccess(false);
        try {
            const updatedUser = await userService.updateUser(user.id, formData);
            updateUserInContext(updatedUser);
            setIsEditing(false);
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (err) {
            setError('Failed to update profile. Please try again.');
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteAccount = async () => {
        if (window.confirm("Are you sure you want to permanently delete your account? This action cannot be undone.")) {
            try {
                await userService.deleteUser(user.id);
                logout(); // Logs out and redirects to login
            } catch (err) {
                setError('Failed to delete account. Please try again.');
                console.error(err);
            }
        }
    };

    return (
        <div className="max-w-[800px] mx-auto w-full animate-[fadeIn_0.3s_ease-out]">
            <h1 className="text-3xl font-bold text-text-primary tracking-tight m-0 mb-8">Settings</h1>
            
            {error && <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">{error}</div>}
            {success && <div className="bg-green-50 text-green-600 p-4 rounded-lg mb-6">Profile updated successfully!</div>}

            <Card className="p-8 mb-6 bg-white border border-slate-200">
                <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                    <h3 className="text-xl font-bold text-slate-800 m-0">Profile Information</h3>
                    {!isEditing && (
                        <Button variant="secondary" onClick={() => setIsEditing(true)}>Edit Profile</Button>
                    )}
                </div>
                
                <form onSubmit={handleSave}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div>
                            <label className="block text-sm font-medium text-slate-500 mb-1">First Name</label>
                            {isEditing ? (
                                <input 
                                    type="text" 
                                    name="firstName" 
                                    value={formData.firstName} 
                                    onChange={handleChange} 
                                    className="w-full text-slate-800 font-medium px-4 py-3 bg-white border border-slate-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg outline-none" 
                                />
                            ) : (
                                <div className="text-slate-800 font-medium px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg">{user?.firstName || 'N/A'}</div>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-500 mb-1">Last Name</label>
                            {isEditing ? (
                                <input 
                                    type="text" 
                                    name="lastName" 
                                    value={formData.lastName} 
                                    onChange={handleChange} 
                                    className="w-full text-slate-800 font-medium px-4 py-3 bg-white border border-slate-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-lg outline-none" 
                                />
                            ) : (
                                <div className="text-slate-800 font-medium px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg">{user?.lastName || 'N/A'}</div>
                            )}
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-500 mb-1">Email Address</label>
                            <div className="text-slate-500 font-medium px-4 py-3 bg-slate-100 border border-slate-200 rounded-lg cursor-not-allowed" title="Email cannot be changed">{user?.email || 'N/A'}</div>
                        </div>
                    </div>

                    {isEditing && (
                        <div className="flex justify-end gap-4 border-t border-slate-100 pt-6">
                            <Button variant="secondary" onClick={() => { setIsEditing(false); setFormData({ firstName: user?.firstName || '', lastName: user?.lastName || '' }); }}>Cancel</Button>
                            <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</Button>
                        </div>
                    )}
                </form>
            </Card>

            <Card className="p-8 bg-white border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">Danger Zone</h3>
                <div className="flex justify-between items-center bg-red-50 p-6 rounded-xl border border-red-100">
                    <div>
                        <h4 className="text-red-800 font-bold mb-1">Delete Account</h4>
                        <p className="text-red-600 text-sm m-0">Permanently delete your account and all associated portfolios.</p>
                    </div>
                    <Button variant="danger" onClick={handleDeleteAccount}>Delete Account</Button>
                </div>
            </Card>
        </div>
    );
};

export default Settings;
