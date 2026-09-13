import React, { useState, useEffect } from 'react';
import Button from '../Button';
import Card from '../Card';
import skillService from '../../services/skillService';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';

const SkillsTab = ({ portfolioId }) => {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        proficiency: 50
    });

    useEffect(() => {
        if (!portfolioId) return;
        fetchSkills();
    }, [portfolioId]);

    const fetchSkills = async () => {
        try {
            const data = await skillService.getSkillsByPortfolioId(portfolioId);
            setSkills(data);
        } catch (error) {
            console.error("Failed to fetch skills", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (skill) => {
        setEditingId(skill.id);
        setFormData({
            name: skill.name || '',
            category: skill.category || '',
            proficiency: skill.proficiency || 50
        });
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormData({
            name: '',
            category: '',
            proficiency: 50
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
            const dataToSubmit = { ...formData, portfolioId };
            if (editingId && editingId !== 'new') {
                await skillService.updateSkill(editingId, dataToSubmit);
            } else {
                await skillService.addSkill(dataToSubmit);
            }
            await fetchSkills();
            handleCancel();
        } catch (error) {
            console.error("Failed to save skill", error);
            alert("Failed to save skill");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this skill?")) {
            try {
                await skillService.deleteSkill(id);
                setSkills(skills.filter(p => p.id !== id));
            } catch (error) {
                console.error("Failed to delete skill", error);
            }
        }
    };

    if (loading) return <div className="text-text-secondary py-8 text-center">Loading skills...</div>;

    const inputClass = "w-full px-4 py-3 bg-[rgba(255,255,255,0.9)] border border-border-color rounded-lg text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent-primary focus:shadow-[0_0_0_2px_rgba(99,102,241,0.2)] placeholder:text-slate-400";
    const labelClass = "text-sm font-medium text-text-secondary mb-1";

    return (
        <div className="animate-[fadeIn_0.3s_ease-out]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-text-primary m-0">Skills</h3>
                {!editingId && (
                    <Button onClick={() => setEditingId('new')} variant="primary" className="!px-4 !py-2">
                        <Plus size={16} /> Add Skill
                    </Button>
                )}
            </div>

            {editingId && (
                <Card className="mb-8 p-6 bg-slate-50 border-slate-200 shadow-none">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <h4 className="text-lg font-semibold m-0 mb-2 border-b border-border-color pb-2">{editingId === 'new' ? 'New Skill' : 'Edit Skill'}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>Skill Name *</label>
                                <input name="name" value={formData.name} onChange={handleChange} placeholder="e.g., React, Java, Design" required className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>Category</label>
                                <input name="category" value={formData.category} onChange={handleChange} placeholder="e.g., Frontend, Backend, Soft Skills" className={inputClass} />
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className={labelClass}>Proficiency ({formData.proficiency}%)</label>
                            <input type="range" name="proficiency" min="1" max="100" value={formData.proficiency} onChange={handleChange} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-accent-primary mt-2" />
                        </div>
                        <div className="mt-4 flex gap-3 justify-end">
                            <Button type="button" variant="secondary" onClick={handleCancel} className="!px-4 !py-2"><X size={16} /> Cancel</Button>
                            <Button type="submit" className="!px-4 !py-2"><Save size={16} /> Save</Button>
                        </div>
                    </form>
                </Card>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {skills.map(skill => (
                    <Card key={skill.id} className="p-5 border-l-4 border-l-purple-500">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h4 className="font-semibold text-lg m-0 mb-1">{skill.name}</h4>
                                <span className="text-xs bg-indigo-50 text-accent-primary px-2.5 py-1 rounded-md font-medium">{skill.category || 'Uncategorized'}</span>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="secondary" onClick={() => handleEdit(skill)} className="!p-1.5"><Edit2 size={14} /></Button>
                                <Button variant="danger" onClick={() => handleDelete(skill.id)} className="!p-1.5"><Trash2 size={14} /></Button>
                            </div>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 mt-4">
                            <div className="bg-accent-primary h-2 rounded-full transition-all duration-500" style={{ width: `${skill.proficiency}%` }}></div>
                        </div>
                    </Card>
                ))}
                {skills.length === 0 && !editingId && (
                    <p className="text-text-secondary italic text-center py-8 col-span-1 sm:col-span-2">No skills added yet.</p>
                )}
            </div>
        </div>
    );
};

export default SkillsTab;
