
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';

function App() {
    return (
        <div className="bg-slate-900 text-white font-sans selection:bg-purple-500 selection:text-white">
            <Navbar />
            <Hero />
            <Chatbot />
            <About />
            <Skills />
            <Portfolio />
            <Contact />

            {/* Footer */}
            <footer className="py-8 bg-slate-950 text-center text-gray-500 text-sm border-t border-slate-900">
                <p>© {new Date().getFullYear()} Subham Kumar Sahu. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
