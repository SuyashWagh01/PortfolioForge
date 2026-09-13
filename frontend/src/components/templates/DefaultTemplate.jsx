import React from 'react';
import { ExternalLink, Code, Briefcase, GraduationCap, Layout, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const DefaultTemplate = ({ portfolio, projects, experiences, skills, educations }) => {
    return (
        <div className="min-h-screen bg-slate-50 font-['Inter',sans-serif] text-slate-800 selection:bg-indigo-100 selection:text-indigo-900">
            {/* Header / Hero Section */}
            <header className="relative pt-32 pb-24 px-6 overflow-hidden bg-white border-b border-slate-200">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white opacity-70 pointer-events-none"></div>
                <div className="max-w-4xl mx-auto relative z-10 text-center animate-[fadeInUp_0.8s_ease-out]">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 font-medium text-sm mb-8 border border-indigo-100">
                        <Sparkles size={16} />
                        Welcome to my portfolio
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
                        {portfolio.title}
                    </h1>
                    {portfolio.description && (
                        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                            {portfolio.description}
                        </p>
                    )}
                    
                    <div className="flex items-center justify-center gap-5">
                        {portfolio.githubUrl && (
                            <a href={portfolio.githubUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-900 hover:text-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
                                <FaGithub size={22} />
                            </a>
                        )}
                        {portfolio.linkedinUrl && (
                            <a href={portfolio.linkedinUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-[#0077b5] hover:text-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
                                <FaLinkedin size={22} />
                            </a>
                        )}
                        {portfolio.leetcodeUrl && (
                            <a href={portfolio.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-[#ffa116] hover:text-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl">
                                <Code size={22} />
                            </a>
                        )}
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-6 py-20 space-y-32">
                
                {/* Experience Section */}
                {experiences.length > 0 && (
                    <section className="animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                                <Briefcase size={20} />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900">Experience</h2>
                        </div>
                        <div className="relative border-l-2 border-indigo-100 ml-5 pl-8 space-y-12">
                            {experiences.map((exp, index) => (
                                <div key={exp.id} className="relative group">
                                    <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-white border-4 border-indigo-200 group-hover:border-indigo-500 transition-colors duration-300"></div>
                                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                                        <h3 className="text-xl font-bold text-slate-900">{exp.position}</h3>
                                        <h4 className="text-lg font-medium text-indigo-600 mb-2">{exp.company}</h4>
                                        <p className="text-sm text-slate-500 font-medium mb-4 uppercase tracking-wider">
                                            {exp.startDate ? new Date(exp.startDate).getFullYear() : ''} - 
                                            {!exp.endDate ? ' Present' : (exp.endDate ? ` ${new Date(exp.endDate).getFullYear()}` : '')}
                                        </p>
                                        {exp.description && <p className="text-slate-600 leading-relaxed">{exp.description}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects Section */}
                {projects.length > 0 && (
                    <section className="animate-[fadeInUp_0.8s_ease-out_0.3s_both]">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                <Layout size={20} />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900">Featured Projects</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {projects.map(proj => (
                                <div key={proj.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
                                    {proj.imageUrl && (
                                        <div className="h-48 bg-cover bg-center overflow-hidden">
                                            <div className="w-full h-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700" style={{backgroundImage: `url(${proj.imageUrl})`}}></div>
                                        </div>
                                    )}
                                    <div className="p-8">
                                        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{proj.title}</h3>
                                        <p className="text-slate-600 leading-relaxed mb-6">{proj.description}</p>
                                        <div className="flex flex-wrap gap-4 mt-auto">
                                            {proj.liveUrl && (
                                                <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
                                                    <ExternalLink size={16} /> Live Demo
                                                </a>
                                            )}
                                            {proj.githubUrl && (
                                                <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                                                    <FaGithub size={16} /> Source Code
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills Section */}
                {skills.length > 0 && (
                    <section className="animate-[fadeInUp_0.8s_ease-out_0.4s_both]">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                                <Code size={20} />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900">Skills & Expertise</h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {skills.map(skill => (
                                <div key={skill.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:border-indigo-200 transition-colors duration-300">
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="font-semibold text-slate-800">{skill.name}</span>
                                        <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-md">{skill.proficiency}%</span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                                        <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${skill.proficiency}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education Section */}
                {educations.length > 0 && (
                    <section className="animate-[fadeInUp_0.8s_ease-out_0.5s_both]">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                                <GraduationCap size={20} />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900">Education</h2>
                        </div>
                        <div className="relative border-l-2 border-indigo-100 ml-5 pl-8 space-y-12">
                            {educations.map(edu => (
                                <div key={edu.id} className="relative group">
                                    <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-white border-4 border-indigo-200 group-hover:border-indigo-500 transition-colors duration-300"></div>
                                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                                        <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                                        <h4 className="text-lg font-medium text-indigo-600 mb-2">{edu.institution}</h4>
                                        <p className="text-sm text-slate-500 font-medium mb-4 uppercase tracking-wider">
                                            {edu.startDate ? new Date(edu.startDate).getFullYear() : ''} - 
                                            {edu.endDate ? ` ${new Date(edu.endDate).getFullYear()}` : ' Present'}
                                        </p>
                                        {edu.description && <p className="text-slate-600 leading-relaxed">{edu.description}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>
            
            <footer className="bg-white border-t border-slate-200 py-12 text-center mt-20">
                <p className="text-slate-500 font-medium">Powered by <Link to="/" className="text-indigo-600 hover:text-indigo-700 transition-colors">PortfolioForge</Link></p>
            </footer>
        </div>
    );
};

export default DefaultTemplate;
