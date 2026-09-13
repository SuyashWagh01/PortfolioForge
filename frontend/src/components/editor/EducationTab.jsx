import React, { useState, useEffect } from 'react';
import Button from '../Button';
import Card from '../Card';
import educationService from '../../services/educationService';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';

const EducationTab = ({ portfolioId }) => {
    const [educations, setEducations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        institution: '',
        degree: '',
        startDate: '',
        endDate: '',
        description: ''
    });

    useEffect(() => {
        if (!portfolioId) return;
        fetchEducations();
    }, [portfolioId]);

    const fetchEducations = async () => {
        try {
            const data = await educationService.getEducationsByPortfolioId(portfolioId);
            setEducations(data.sort((a, b) => new Date(b.startDate) - new Date(a.startDate)));
        } catch (error) {
            console.error("Failed to fetch educations", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (edu) => {
        setEditingId(edu.id);
        setFormData({
            institution: edu.institution || '',
            degree: edu.degree || '',
            startDate: edu.startDate ? edu.startDate.substring(0, 10) : '',
            endDate: edu.endDate ? edu.endDate.substring(0, 10) : '',
            description: edu.description || ''
        });
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormData({
            institution: '',
            degree: '',
            startDate: '',
            endDate: '',
            description: ''
        });
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const dataToSubmit = { ...formData };
            if (editingId && editingId !== 'new') {
                await educationService.updateEducation(editingId, dataToSubmit);
            } else {
                await educationService.addEducation(portfolioId, dataToSubmit);
            }
            await fetchEducations();
            handleCancel();
        } catch (error) {
            console.error("Failed to save education", error);
            alert("Failed to save education");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this education record?")) {
            try {
                await educationService.deleteEducation(id);
                setEducations(educations.filter(p => p.id !== id));
            } catch (error) {
                console.error("Failed to delete education", error);
            }
        }
    };

    if (loading) return <div className="text-text-secondary py-8 text-center">Loading education...</div>;

    const inputClass = "w-full px-4 py-3 bg-[rgba(255,255,255,0.9)] border border-border-color rounded-lg text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent-primary focus:shadow-[0_0_0_2px_rgba(99,102,241,0.2)] placeholder:text-slate-400";
    const labelClass = "text-sm font-medium text-text-secondary mb-1";

    return (
        <div className="animate-[fadeIn_0.3s_ease-out]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-text-primary m-0">Education</h3>
                {!editingId && (
                    <Button onClick={() => setEditingId('new')} variant="primary" className="!px-4 !py-2">
                        <Plus size={16} /> Add Education
                    </Button>
                )}
            </div>

            {editingId && (
                <Card className="mb-8 p-6 bg-slate-50 border-slate-200 shadow-none">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <h4 className="text-lg font-semibold m-0 mb-2 border-b border-border-color pb-2">{editingId === 'new' ? 'New Education' : 'Edit Education'}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>Institution *</label>
                                <input name="institution" value={formData.institution} onChange={handleChange} required className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>Degree *</label>
                                <input name="degree" value={formData.degree} onChange={handleChange} required className={inputClass} />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>Start Date</label>
                                <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>End Date</label>
                                <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} className={inputClass} />
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className={labelClass}>Description</label>
                            <textarea name="description" value={formData.description} onChange={handleChange} rows="3" className={inputClass} />
                        </div>
                        <div className="mt-4 flex gap-3 justify-end">
                            <Button type="button" variant="secondary" onClick={handleCancel} className="!px-4 !py-2"><X size={16} /> Cancel</Button>
                            <Button type="submit" className="!px-4 !py-2"><Save size={16} /> Save</Button>
                        </div>
                    </form>
                </Card>
            )}

            <div className="space-y-4">
                {educations.map(edu => (
                    <Card key={edu.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 border-l-4 border-l-sky-500">
                        <div className="mb-4 sm:mb-0">
                            <h4 className="font-semibold text-lg m-0 mb-1">{edu.degree}</h4>
                            <p className="text-text-primary font-medium m-0 mb-2">{edu.institution}</p>
                            <p className="text-sm text-text-secondary m-0">
                                {edu.startDate ? new Date(edu.startDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' }) : 'N/A'} - 
                                {edu.endDate ? new Date(edu.endDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short' }) : ' Present'}
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="secondary" onClick={() => handleEdit(edu)} className="!p-2"><Edit2 size={16} /></Button>
                            <Button variant="danger" onClick={() => handleDelete(edu.id)} className="!p-2"><Trash2 size={16} /></Button>
                        </div>
                    </Card>
                ))}
                {educations.length === 0 && !editingId && (
                    <p className="text-text-secondary italic text-center py-8">No education records added yet.</p>
                )}
            </div>
        </div>
    );
};

export default EducationTab;
