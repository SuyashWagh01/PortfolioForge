import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import portfolioService from '../services/portfolioService';
import Card from '../components/Card';
import Button from '../components/Button';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [portfolios, setPortfolios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPortfolios = async () => {
            if (!user) return;
            try {
                const data = await portfolioService.getUserPortfolios(user.id);
                setPortfolios(data);
            } catch (err) {
                setError('Failed to fetch portfolios');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchPortfolios();
    }, [user]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this portfolio?')) {
            try {
                await portfolioService.deletePortfolio(id);
                setPortfolios(portfolios.filter(p => p.id !== id));
            } catch (err) {
                console.error('Failed to delete portfolio', err);
                alert('Failed to delete portfolio');
            }
        }
    };

    if (loading) return <div className="flex justify-center items-center h-[50vh] text-text-secondary text-lg">Loading your portfolios...</div>;

    return (
        <div className="max-w-[1200px] mx-auto w-full">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-text-primary tracking-tight m-0">My Portfolios</h1>
                <Button onClick={() => navigate('/portfolio/new')}>
                    <Plus size={18} /> Create New Portfolio
                </Button>
            </div>

            {error && <div className="text-red-500 text-sm mt-1">{error}</div>}

            {portfolios.length === 0 && !error ? (
                <div className="text-center py-16 bg-white border-2 border-dashed border-slate-300 rounded-2xl mt-8 hover:border-indigo-400 hover:bg-slate-50 transition-colors duration-300 cursor-pointer flex flex-col items-center justify-center" onClick={() => navigate('/portfolio/new')}>
                    <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                        <Plus size={32} />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Create Your First Portfolio</h3>
                    <p className="text-slate-500 mb-6 max-w-md">You don't have any portfolios yet. Start building your personal brand and showcasing your work!</p>
                    <Button variant="primary" className="!px-6 !py-3 font-semibold text-base">
                        Get Started
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portfolios.map(portfolio => (
                        <Card key={portfolio.id} title={portfolio.title} className="flex flex-col h-full hover:shadow-xl transition-all duration-300">
                            <p className="text-text-secondary mb-4 leading-relaxed flex-1 text-sm">{portfolio.description ? (portfolio.description.length > 100 ? `${portfolio.description.substring(0, 100)}...` : portfolio.description) : 'No description provided.'}</p>
                            
                            <div className="flex flex-col gap-3 mb-5">
                                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                                    <span className="inline-block bg-indigo-50 text-accent-primary font-semibold px-2.5 py-1 rounded-md">{portfolio.theme || 'Default Theme'}</span>
                                    {portfolio.createdAt && <span>• Created {new Date(portfolio.createdAt).toLocaleDateString()}</span>}
                                </div>
                                
                                {(portfolio.githubUrl || portfolio.linkedinUrl) && (
                                    <div className="flex gap-2">
                                        {portfolio.githubUrl && <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded font-medium flex items-center gap-1">GitHub Configured</span>}
                                        {portfolio.linkedinUrl && <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded font-medium flex items-center gap-1">LinkedIn Configured</span>}
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-2 pt-4 border-t border-slate-100 mt-auto">
                                <Button variant="primary" onClick={() => window.open(`/portfolio/view/${portfolio.slug}`, '_blank')} title="View Public Portfolio" className="flex-1 !py-2 flex items-center justify-center gap-2">
                                    <Eye size={16} /> View
                                </Button>
                                <Button variant="secondary" onClick={() => {
                                    navigator.clipboard.writeText(`${window.location.origin}/portfolio/view/${portfolio.slug}`);
                                    alert('Link copied to clipboard!');
                                }} title="Copy Public Link" className="!px-3 !py-2 bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                                </Button>
                                <Button variant="secondary" onClick={() => navigate(`/portfolio/edit/${portfolio.id}`)} title="Edit" className="!px-3 !py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-100">
                                    <Edit2 size={16} />
                                </Button>
                                <Button variant="danger" onClick={() => handleDelete(portfolio.id)} title="Delete" className="!px-3 !py-2">
                                    <Trash2 size={16} />
                                </Button>
                            </div>
                        </Card>
                    ))}
                    <div 
                        className="flex flex-col items-center justify-center h-full min-h-[280px] bg-white border-2 border-dashed border-slate-300 rounded-2xl hover:border-indigo-400 hover:bg-slate-50 transition-all duration-300 cursor-pointer group"
                        onClick={() => navigate('/portfolio/new')}
                    >
                        <div className="w-14 h-14 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mb-3 group-hover:bg-indigo-100 group-hover:scale-110 transition-all duration-300">
                            <Plus size={28} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">Create Portfolio</h3>
                        <p className="text-sm text-slate-500 text-center px-6 mt-1">Start a new portfolio to showcase different projects or skills.</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
