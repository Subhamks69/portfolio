
import React from 'react';
import { motion } from 'framer-motion';
import resumeData from '../data/resume.json';

const Skills = () => {
    const { creative, technical } = resumeData.skills;

    return (
        <section id="skills" className="py-20 bg-slate-900 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My Skills</h2>
                    <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16">
                    {/* Creative Skills */}
                    <div>
                        <h3 className="text-2xl font-semibold text-white mb-8 flex items-center">
                            <span className="text-purple-400 mr-2">✦</span> Creative
                        </h3>
                        <div className="space-y-6">
                            {creative.map((skill, index) => (
                                <motion.div
                                    key={skill.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="flex justify-between mb-1">
                                        <span className="text-gray-300 font-medium">{skill.name}</span>
                                        <span className="text-purple-400 text-sm">{skill.level}%</span>
                                    </div>
                                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.level}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                            className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Technical Skills */}
                    <div>
                        <h3 className="text-2xl font-semibold text-white mb-8 flex items-center">
                            <span className="text-blue-400 mr-2">❖</span> Technical
                        </h3>
                        <div className="space-y-6">
                            {technical.map((skill, index) => (
                                <motion.div
                                    key={skill.name}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="flex justify-between mb-1">
                                        <span className="text-gray-300 font-medium">{skill.name}</span>
                                        <span className="text-blue-400 text-sm">{skill.level}%</span>
                                    </div>
                                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.level}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, delay: 0.5 }}
                                            className="h-full bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
