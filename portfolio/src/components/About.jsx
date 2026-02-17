
import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Code, Palette } from 'lucide-react';
import resumeData from '../data/resume.json';

const About = () => {
    return (
        <section id="about" className="py-20 bg-slate-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
                    <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <p className="text-gray-300 leading-relaxed text-lg">
                            {resumeData.careerObjective}
                        </p>
                        <p className="text-gray-300 leading-relaxed text-lg">
                            My expertise spans **Video Editing**, **3D Animation**, and **Cinematography**. I combine technical precision with artistic vision to create compelling content.
                        </p>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
                                <Code className="text-purple-500 mb-2" size={24} />
                                <h3 className="font-semibold text-white">Developer</h3>
                                <p className="text-sm text-gray-400">C, C++, React</p>
                            </div>
                            <div className="p-4 bg-slate-900 rounded-lg border border-slate-700">
                                <Palette className="text-purple-500 mb-2" size={24} />
                                <h3 className="font-semibold text-white">Artist</h3>
                                <p className="text-sm text-gray-400">Blender, Premiere</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="bg-slate-900 p-8 rounded-2xl border border-slate-700 hover:border-purple-500/50 transition-colors"
                    >
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            <BookOpen className="text-purple-500" /> Education
                        </h3>

                        <div className="relative border-l-2 border-slate-700 ml-3 space-y-8 pl-8 pb-4">
                            {resumeData.education.map((edu, index) => (
                                <div className="relative" key={index}>
                                    <div className="absolute -left-[39px] bg-slate-700 rounded-full p-1 border-4 border-slate-900">
                                        <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                                    </div>
                                    <h4 className="text-lg font-semibold text-white">{edu.degree}</h4>
                                    <p className="text-purple-400 text-sm mb-1">{edu.year} | {edu.institution}</p>
                                    <p className="text-gray-400 text-sm">{edu.details}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
