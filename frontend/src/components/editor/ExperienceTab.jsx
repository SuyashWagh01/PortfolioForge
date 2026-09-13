import React, { useState, useEffect } from 'react';
import Button from '../Button';
import Card from '../Card';
import experienceService from '../../services/experienceService';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';

const ExperienceTab = ({ portfolioId }) => {
    const [experiences, setExperiences] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        isCurrent: false,
        description: ''
    });

    useEffect(() => {
        if (!portfolioId) return;
        fetchExperiences();
    }, [portfolioId]);

    const fetchExperiences = async () => {
        try {
            const data = await experienceService.getExperiencesByPortfolioId(portfolioId);
            setExperiences(data.sort((a, b) => new Date(b.startDate) - new Date(a.startDate)));
        } catch (error) {
            console.error("Failed to fetch experiences", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (exp) => {
        setEditingId(exp.id);
        setFormData({
            company: exp.company || '',
            position: exp.position || '',
            startDate: exp.startDate ? exp.startDate.substring(0, 10) : '',
            endDate: exp.endDate ? exp.endDate.substring(0, 10) : '',
            isCurrent: exp.isCurrent || false,
            description: exp.description || ''
        });
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormData({
            company: '',
            position: '',
            startDate: '',
            endDate: '',
            isCurrent: false,
            description: ''
        });
    };

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({
            ...formData,
            [e.target.name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const dataToSubmit = { ...formData, portfolioId };
            if (dataToSubmit.isCurrent) dataToSubmit.endDate = null;
            
            if (editingId && editingId !== 'new') {
                await experienceService.updateExperience(editingId, dataToSubmit);
            } else {
                await experienceService.addExperience(dataToSubmit);
            }
            await fetchExperiences();
            handleCancel();
        } catch (error) {
            console.error("Failed to save experience", error);
            alert("Failed to save experience");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this experience?")) {
            try {
                await experienceService.deleteExperience(id);
                setExperiences(experiences.filter(p => p.id !== id));
            } catch (error) {
                console.error("Failed to delete experience", error);
            }
        }
    };

    if (loading) return <div className="text-text-secondary py-8 text-center">Loading experience...</div>;

    const inputClass = "w-full px-4 py-3 bg-[rgba(255,255,255,0.9)] border border-border-color rounded-lg text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent-primary focus:shadow-[0_0_0_2px_rgba(99,102,241,0.2)] placeholder:text-slate-400";
    const labelClass = "text-sm font-medium text-text-secondary mb-1";

    return (
        <div className="animate-[fadeIn_0.3s_ease-out]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-text-primary m-0">Experience</h3>
                {!editingId && (
                    <Button onClick={() => setEditingId('new')} variant="primary" className="!px-4 !py-2">
                        <Plus size={16} /> Add Experience
                    </Button>
                )}
            </div>

            {editingId && (
                <Card className="mb-8 p-6 bg-slate-50 border-slate-200 shadow-none">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <h4 className="text-lg font-semibold m-0 mb-2 border-b border-border-color pb-2">{editingId === 'new' ? 'New Experience' : 'Edit Experience'}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>Company *</label>
                                <input name="company" value={formData.company} onChange={handleChange} required className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>Role *</label>
                                <input name="position" value={formData.position} onChange={handleChange} required className={inputClass} />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>Start Date *</label>
                                <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>End Date</label>
                                <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} className={inputClass} />
                                <small className="text-text-secondary text-xs mt-1">Leave blank if currently working here</small>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className={labelClass}>Description</label>
                            <textarea name="description" value={formData.description} onChange={handleChange} rows="4" className={inputClass} placeholder="Describe your responsibilities and achievements..." />
                        </div>
                        <div className="mt-4 flex gap-3 justify-end">
                            <Button type="button" variant="secondary" onClick={handleCancel} className="!px-4 !py-2"><X size={16} /> Cancel</Button>
                            <Button type="submit" className="!px-4 !py-2"><Save size={16} /> Save</Button>
                        </div>
                    </form>
                </Card>
            )}

            <div className="space-y-4">
                {experiences.map(exp => (
                    <Card key={exp.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 border-l-4 border-l-emerald-500">
                        <div className="mb-4 sm:mb-0">
                            <h4 className="font-semibold text-lg m-0 mb-1">{exp.position} at {exp.company}</h4>
                            <p className="text-sm font-medium text-accent-primary m-0 mb-2">
                                {new Date(exp.startDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })} - 
                                {exp.endDate ? new Date(exp.endDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' }) : ' Present'}
                            </p>
                            <p className="text-sm text-text-secondary m-0">{exp.description?.substring(0, 100)}{exp.description?.length > 100 ? '...' : ''}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="secondary" onClick={() => handleEdit(exp)} className="!p-2"><Edit2 size={16} /></Button>
                            <Button variant="danger" onClick={() => handleDelete(exp.id)} className="!p-2"><Trash2 size={16} /></Button>
                        </div>
                    </Card>
                ))}
                {experiences.length === 0 && !editingId && (
                    <p className="text-text-secondary italic text-center py-8">No experience added yet.</p>
                )}
            </div>
        </div>
    );
};

export default ExperienceTab;
