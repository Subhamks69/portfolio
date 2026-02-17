
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Youtube } from 'lucide-react';
import resumeData from '../data/resume.json';

const Portfolio = () => {
    const projects = resumeData.projects;

    return (
        <section id="portfolio" className="py-20 bg-slate-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Featured Work</h2>
                    <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full"></div>
                    <p className="mt-4 text-gray-400">A curation of my video edits, 3D art, and code.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative overflow-hidden rounded-xl bg-slate-900 border border-slate-700 shadow-xl"
                        >
                            <div className="aspect-video overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80" />
                            </div>

                            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                                <span className={`text-xs font-bold px-2 py-1 rounded bg-${project.color}-500/20 text-${project.color}-400 mb-2 inline-block`}>
                                    {project.category}
                                </span>
                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                                    {project.description}
                                </p>
                                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                                    <button className="flex items-center text-sm text-white hover:text-purple-400">
                                        <ExternalLink size={16} className="mr-1" /> View Project
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
