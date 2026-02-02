
import React from 'react';
import { SENAL_CV_DATA } from './constants';
import { Section } from './components/Section';
import { Button } from './components/Button';
import { AIChat } from './components/AIChat';

const App: React.FC = () => {
  const { personalInfo, education, experience, publications, researchInterests, projects, skills } = SENAL_CV_DATA;

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-indigo-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-xl text-indigo-700 font-serif">SD.</span>
          <div className="flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
            <a href="#research" className="hover:text-indigo-600 transition-colors">Research</a>
            <a href="#publications" className="hover:text-indigo-600 transition-colors">Publications</a>
            <a href="#experience" className="hover:text-indigo-600 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-indigo-600 transition-colors">Projects</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-slate-400 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img 
              src={`https://picsum.photos/seed/${personalInfo.name}/400/400`} 
              alt={personalInfo.name} 
              className="relative w-48 h-48 md:w-64 md:h-64 object-cover rounded-3xl shadow-xl grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-4">{personalInfo.name}</h1>
            <p className="text-xl md:text-2xl text-indigo-600 font-medium mb-6">{personalInfo.title}</p>
            <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl">
              {personalInfo.bio}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <Button onClick={() => window.open(`mailto:${personalInfo.email}`)}>
                <i className="fas fa-envelope mr-2"></i> Get in Touch
              </Button>
              <div className="flex items-center space-x-4 ml-2">
                <a href={personalInfo.links.scholar} className="text-slate-400 hover:text-indigo-600 text-2xl transition-colors"><i className="fas fa-graduation-cap"></i></a>
                <a href={personalInfo.links.github} className="text-slate-400 hover:text-slate-900 text-2xl transition-colors"><i className="fab fa-github"></i></a>
                <a href={personalInfo.links.linkedin} className="text-slate-400 hover:text-blue-600 text-2xl transition-colors"><i className="fab fa-linkedin"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Interests */}
      <Section id="research" title="Research Interests">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {researchInterests.map((interest, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <i className={`fas ${['fa-network-wired', 'fa-brain', 'fa-leaf', 'fa-user-shield'][i % 4]} text-xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{interest}</h3>
              <p className="text-slate-500 text-sm">Active research and investigation into scalable approaches for modern computing.</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Publications */}
      <Section id="publications" title="Selected Publications">
        <div className="space-y-8">
          {publications.map((pub, i) => (
            <div key={i} className="group relative pl-8 border-l-2 border-slate-200 hover:border-indigo-600 transition-colors">
              <span className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-slate-300 group-hover:border-indigo-600 transition-colors"></span>
              <div className="mb-1 flex items-center space-x-3">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 uppercase">{pub.type}</span>
                <span className="text-sm font-semibold text-slate-400">{pub.year}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-700 transition-colors">
                {pub.title}
              </h3>
              <p className="text-slate-600 mt-1">{pub.authors}</p>
              <p className="text-slate-500 italic text-sm mt-1">{pub.venue}</p>
              {pub.link && (
                <a href={pub.link} className="inline-block mt-3 text-sm font-medium text-indigo-600 hover:text-indigo-800">
                  Read Paper <i className="fas fa-arrow-right ml-1 text-xs"></i>
                </a>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Education & Experience */}
      <div className="bg-slate-900 text-white py-12">
        <Section id="experience" title="Education & Experience" className="!max-w-5xl !text-white !border-slate-800">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-xl font-bold mb-8 flex items-center"><i className="fas fa-university mr-3 text-indigo-400"></i> Education</h3>
              <div className="space-y-10">
                {education.map((edu, i) => (
                  <div key={i}>
                    <p className="text-indigo-400 text-sm font-bold mb-1">{edu.period}</p>
                    <h4 className="text-lg font-bold">{edu.degree}</h4>
                    <p className="text-slate-400">{edu.institution}</p>
                    {edu.description && <p className="text-slate-500 text-sm mt-2">{edu.description}</p>}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-8 flex items-center"><i className="fas fa-briefcase mr-3 text-indigo-400"></i> Experience</h3>
              <div className="space-y-10">
                {experience.map((exp, i) => (
                  <div key={i}>
                    <p className="text-indigo-400 text-sm font-bold mb-1">{exp.period}</p>
                    <h4 className="text-lg font-bold">{exp.role}</h4>
                    <p className="text-slate-400">{exp.organization}</p>
                    <ul className="mt-4 space-y-2">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="text-slate-400 text-sm flex items-start">
                          <i className="fas fa-caret-right text-indigo-500 mr-2 mt-1"></i>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>
      </div>

      {/* Projects & Skills */}
      <Section id="projects" title="Projects & Skills">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Technical Projects</h3>
            {projects.map((proj, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-lg font-bold text-slate-900">{proj.name}</h4>
                  {proj.link && <a href={proj.link} className="text-slate-400 hover:text-slate-900"><i className="fab fa-github text-xl"></i></a>}
                </div>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">{proj.description}</p>
                <div className="flex flex-wrap gap-2">
                  {proj.tech.map((t, j) => (
                    <span key={j} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-6">Technical Skills</h3>
            <div className="space-y-8">
              {skills.map((cat, i) => (
                <div key={i}>
                  <h4 className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-4">{cat.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item, j) => (
                      <span key={j} className="px-3 py-1 border border-slate-200 text-slate-700 rounded-lg text-sm bg-white">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12 px-6 text-center">
        <p className="text-slate-400 text-sm mb-4">
          © {new Date().getFullYear()} Senal Dharmasiri. All rights reserved.
        </p>
        <div className="flex justify-center space-x-6 text-slate-300">
          <a href={personalInfo.links.scholar} className="hover:text-indigo-600 transition-colors"><i className="fas fa-graduation-cap"></i></a>
          <a href={personalInfo.links.github} className="hover:text-slate-900 transition-colors"><i className="fab fa-github"></i></a>
          <a href={personalInfo.links.linkedin} className="hover:text-blue-600 transition-colors"><i className="fab fa-linkedin"></i></a>
        </div>
      </footer>

      {/* AI Assistant */}
      <AIChat />
    </div>
  );
};

export default App;
