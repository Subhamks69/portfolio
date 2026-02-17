import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import resumeData from '../data/resume.json';

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center justify-center relative bg-slate-900 overflow-hidden">
            {/* Background gradients */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-32 left-20 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

            <div className="text-center z-10 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-purple-400 font-medium tracking-wide mb-4">HELLO, I'M</h2>
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                        {resumeData.personalInfo.name}
                    </h1>
                    <div className="h-1 w-24 bg-purple-500 mx-auto mb-8 rounded-full"></div>
                    <p className="text-xl md:text-2xl text-gray-300 mb-8 font-light">
                        {resumeData.personalInfo.roles.map((role, index) => (
                            <span key={index}>
                                {role} {index < resumeData.personalInfo.roles.length - 1 && <span className="text-purple-500 mx-2">|</span>}
                            </span>
                        ))}
                    </p>

                    <div className="flex justify-center gap-4">
                        <a
                            href="#portfolio"
                            className="px-8 py-3 rounded-full bg-purple-600 text-white font-medium hover:bg-purple-700 transition-all hover:scale-105 shadow-lg shadow-purple-600/30"
                        >
                            View My Work
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3 rounded-full border border-purple-500 text-purple-400 font-medium hover:bg-purple-500/10 transition-all hover:scale-105"
                        >
                            Contact Me
                        </a>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce"
            >
                <ChevronDown className="text-gray-500" size={32} />
            </motion.div>
        </section>
    );
};

export default Hero;
