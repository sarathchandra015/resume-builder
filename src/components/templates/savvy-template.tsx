import type { ResumeData } from '@/lib/resume-data';
import { Mail, Phone, Globe, Linkedin, Github, Link as LinkIcon } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export default function SavvyTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects } = data;

  const renderLink = (url: string | undefined) => {
    if (!url) return null;
    return url.replace(/^(https?:\/\/)?(www\.)?/, '');
  };

  return (
    <div className="p-8 md:p-12 font-sans text-[10pt] leading-snug bg-white h-full w-full">
      <div className="flex flex-col h-full">
        {/* Header */}
        <header className="text-center mb-6">
          <h1 className="text-4xl font-bold tracking-tight text-gray-800">{personalInfo.name || 'Your Name'}</h1>
          <div className="flex items-center justify-center gap-x-4 gap-y-1 text-xs mt-2 text-gray-600 flex-wrap">
            {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1.5 hover:text-primary"><Mail size={12} /> {personalInfo.email}</a>}
            {personalInfo.phone && <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-1.5 hover:text-primary"><Phone size={12} /> {personalInfo.phone}</a>}
            {personalInfo.website && <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary"><Globe size={12} /> {renderLink(personalInfo.website)}</a>}
            {personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary"><Linkedin size={12} /> {renderLink(personalInfo.linkedin)}</a>}
            {personalInfo.github && <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary"><Github size={12} /> {renderLink(personalInfo.github)}</a>}
          </div>
        </header>
        
        <div className="space-y-6">
          {/* Summary */}
          {summary && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary border-b-2 border-primary pb-1 mb-2">Summary</h2>
              <p className="text-gray-700">{summary}</p>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary border-b-2 border-primary pb-1 mb-2">Experience</h2>
              <div className="space-y-3">
                {experience.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-semibold text-gray-800">{exp.company}</h3>
                      <p className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</p>
                    </div>
                    <p className="text-sm text-gray-600 italic">{exp.role}</p>
                    {exp.description && (
                      <ul className="mt-1 list-disc list-outside pl-4 text-gray-700 text-xs space-y-1">
                        {exp.description.split('\n').map((line, i) => line.trim() && <li key={i}>{line.replace(/^- /, '')}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

           {/* Projects */}
          {projects.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary border-b-2 border-primary pb-1 mb-2">Projects</h2>
              <div className="space-y-3">
                {projects.map(proj => (
                  <div key={proj.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-semibold text-gray-800">{proj.name}</h3>
                      {proj.url && <a href={proj.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-primary"><LinkIcon size={10} /> {renderLink(proj.url)}</a>}
                    </div>
                    {proj.description && <p className="text-xs text-gray-700 mt-1">{proj.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary border-b-2 border-primary pb-1 mb-2">Education</h2>
              <div className="space-y-3">
                {education.map(edu => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-semibold text-gray-800">{edu.institution}</h3>
                       <p className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</p>
                    </div>
                    <p className="text-sm text-gray-600 italic">{edu.degree}</p>
                    {edu.description && <p className="text-xs text-gray-700 mt-1">{edu.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary border-b-2 border-primary pb-1 mb-2">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                  <span key={skill} className="bg-secondary text-secondary-foreground text-xs px-2 py-1 rounded-md">{skill}</span>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
