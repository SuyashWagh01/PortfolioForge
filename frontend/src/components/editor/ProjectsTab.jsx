import React, { useState, useEffect } from 'react';
import Button from '../Button';
import Card from '../Card';
import projectService from '../../services/projectService';
import { Plus, Trash2, Edit2, Save, X } from 'lucide-react';

const ProjectsTab = ({ portfolioId }) => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        imageUrl: '',
        liveUrl: '',
        githubUrl: '',
        sortOrder: 0
    });

    useEffect(() => {
        if (!portfolioId) return;
        fetchProjects();
    }, [portfolioId]);

    const fetchProjects = async () => {
        try {
            const data = await projectService.getProjectsByPortfolioId(portfolioId);
            setProjects(data.sort((a, b) => a.sortOrder - b.sortOrder));
        } catch (error) {
            console.error("Failed to fetch projects", error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (project) => {
        setEditingId(project.id);
        setFormData({
            title: project.title || '',
            description: project.description || '',
            imageUrl: project.imageUrl || '',
            liveUrl: project.liveUrl || '',
            githubUrl: project.githubUrl || '',
            sortOrder: project.sortOrder || 0
        });
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormData({
            title: '',
            description: '',
            imageUrl: '',
            liveUrl: '',
            githubUrl: '',
            sortOrder: 0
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
            const dataToSubmit = { 
                ...formData, 
                portfolioId,
                sortOrder: parseInt(formData.sortOrder, 10) || 0
            };
            if (editingId && editingId !== 'new') {
                await projectService.updateProject(editingId, dataToSubmit);
            } else {
                await projectService.addProject(dataToSubmit);
            }
            await fetchProjects();
            handleCancel();
        } catch (error) {
            console.error("Failed to save project", error);
            alert("Failed to save project");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this project?")) {
            try {
                await projectService.deleteProject(id);
                setProjects(projects.filter(p => p.id !== id));
            } catch (error) {
                console.error("Failed to delete project", error);
            }
        }
    };

    if (loading) return <div className="text-text-secondary py-8 text-center">Loading projects...</div>;

    const inputClass = "w-full px-4 py-3 bg-[rgba(255,255,255,0.9)] border border-border-color rounded-lg text-text-primary text-base transition-all duration-200 focus:outline-none focus:border-accent-primary focus:shadow-[0_0_0_2px_rgba(99,102,241,0.2)] placeholder:text-slate-400";
    const labelClass = "text-sm font-medium text-text-secondary mb-1";

    return (
        <div className="animate-[fadeIn_0.3s_ease-out]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-text-primary m-0">Projects</h3>
                {!editingId && (
                    <Button onClick={() => setEditingId('new')} variant="primary" className="!px-4 !py-2">
                        <Plus size={16} /> Add Project
                    </Button>
                )}
            </div>

            {editingId && (
                <Card className="mb-8 p-6 bg-slate-50 border-slate-200 shadow-none">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <h4 className="text-lg font-semibold m-0 mb-2 border-b border-border-color pb-2">{editingId === 'new' ? 'New Project' : 'Edit Project'}</h4>
                        <div className="flex flex-col gap-1">
                            <label className={labelClass}>Title *</label>
                            <input name="title" value={formData.title} onChange={handleChange} required className={inputClass} />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className={labelClass}>Description</label>
                            <textarea name="description" value={formData.description} onChange={handleChange} rows="3" className={inputClass} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>Image URL</label>
                                <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://..." className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>Sort Order *</label>
                                <input type="number" name="sortOrder" value={formData.sortOrder} onChange={handleChange} required className={inputClass} />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>Live URL</label>
                                <input name="liveUrl" value={formData.liveUrl} onChange={handleChange} className={inputClass} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className={labelClass}>GitHub URL</label>
                                <input name="githubUrl" value={formData.githubUrl} onChange={handleChange} className={inputClass} />
                            </div>
                        </div>
                        <div className="mt-4 flex gap-3 justify-end">
                            <Button type="button" variant="secondary" onClick={handleCancel} className="!px-4 !py-2"><X size={16} /> Cancel</Button>
                            <Button type="submit" className="!px-4 !py-2"><Save size={16} /> Save</Button>
                        </div>
                    </form>
                </Card>
            )}

            <div className="space-y-4">
                {projects.map(project => (
                    <Card key={project.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 border-l-4 border-l-accent-primary">
                        <div className="mb-4 sm:mb-0">
                            <h4 className="font-semibold text-lg m-0 mb-1">{project.title}</h4>
                            <p className="text-sm text-text-secondary m-0">{project.description?.substring(0, 80)}{project.description?.length > 80 ? '...' : ''}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="secondary" onClick={() => handleEdit(project)} className="!p-2"><Edit2 size={16} /></Button>
                            <Button variant="danger" onClick={() => handleDelete(project.id)} className="!p-2"><Trash2 size={16} /></Button>
                        </div>
                    </Card>
                ))}
                {projects.length === 0 && !editingId && (
                    <p className="text-text-secondary italic text-center py-8">No projects added yet.</p>
                )}
            </div>
        </div>
    );
};

export default ProjectsTab;
