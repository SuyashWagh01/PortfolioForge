import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import portfolioService from '../services/portfolioService';
import Button from '../components/Button';
import Card from '../components/Card';
import { ArrowLeft } from 'lucide-react';
import BasicInfoTab from '../components/editor/BasicInfoTab';
import ProjectsTab from '../components/editor/ProjectsTab';
import ExperienceTab from '../components/editor/ExperienceTab';
import SkillsTab from '../components/editor/SkillsTab';
import EducationTab from '../components/editor/EducationTab';

const PortfolioEditor = () => {
    const { id } = useParams(); // If id exists, we are editing, otherwise creating
    const isEditing = !!id;
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState('basic');
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        description: '',
        theme: 'default',
        githubUrl: '',
        linkedinUrl: '',
        leetcodeUrl: ''
    });
    const [loading, setLoading] = useState(isEditing);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isEditing) {
            const fetchPortfolio = async () => {
                try {
                    const data = await portfolioService.getPortfolioById(id);
                    setFormData({
                        title: data.title || '',
                        slug: data.slug || '',
                        description: data.description || '',
                        theme: data.theme || 'default',
                        githubUrl: data.githubUrl || '',
                        linkedinUrl: data.linkedinUrl || '',
                        leetcodeUrl: data.leetcodeUrl || ''
                    });
                } catch (err) {
                    setError('Failed to fetch portfolio details.');
                } finally {
                    setLoading(false);
                }
            };
            fetchPortfolio();
        }
    }, [id, isEditing]);

    const handleBasicInfoChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleBasicInfoSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);

        try {
            if (isEditing) {
                await portfolioService.updatePortfolio(id, formData);
                alert("Basic info saved successfully!");
            } else {
                const newPortfolio = await portfolioService.createPortfolio(user.id, formData);
                navigate(`/portfolio/edit/${newPortfolio.id}`);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save portfolio.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="flex justify-center items-center h-[50vh] text-text-secondary text-lg">Loading editor...</div>;

    const tabs = [
        { id: 'basic', label: 'Basic Info' },
        { id: 'projects', label: 'Projects', disabled: !isEditing },
        { id: 'experience', label: 'Experience', disabled: !isEditing },
        { id: 'skills', label: 'Skills', disabled: !isEditing },
        { id: 'education', label: 'Education', disabled: !isEditing }
    ];

    return (
        <div className="max-w-[1000px] mx-auto w-full animate-[fadeIn_0.4s_ease-out]">
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                    <Button variant="secondary" onClick={() => navigate('/')}>
                        <ArrowLeft size={18} /> Back to Dashboard
                    </Button>
                    <h2 className="m-0 text-3xl font-bold text-text-primary tracking-tight">{isEditing ? 'Edit Portfolio' : 'Create New Portfolio'}</h2>
                </div>
                {isEditing && (
                    <Button variant="secondary" onClick={() => window.open(`/portfolio/view/${formData.slug}`, '_blank')}>
                        Preview Live Portfolio
                    </Button>
                )}
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-full md:w-[240px] flex-shrink-0 flex flex-col gap-2 bg-white p-4 rounded-xl border border-border-color shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                    {tabs.map(tab => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                className={`px-4 py-3 text-left border-none rounded-lg cursor-pointer font-medium transition-all duration-200 ${isActive ? 'bg-indigo-600 text-white shadow-md' : 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900'} ${tab.disabled ? 'opacity-50 cursor-not-allowed hover:bg-transparent hover:text-slate-600' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                                disabled={tab.disabled}
                                title={tab.disabled ? 'Save basic info first' : ''}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                <div className="flex-1 min-w-0 w-full">
                    <Card className="p-8">
                        {activeTab === 'basic' && (
                            <BasicInfoTab 
                                formData={formData} 
                                handleChange={handleBasicInfoChange} 
                                handleSubmit={handleBasicInfoSubmit} 
                                saving={saving} 
                                error={error} 
                            />
                        )}
                        {activeTab === 'projects' && <ProjectsTab portfolioId={id} />}
                        {activeTab === 'experience' && <ExperienceTab portfolioId={id} />}
                        {activeTab === 'skills' && <SkillsTab portfolioId={id} />}
                        {activeTab === 'education' && <EducationTab portfolioId={id} />}
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default PortfolioEditor;
