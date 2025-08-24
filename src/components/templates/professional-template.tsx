import type { ResumeData } from '@/lib/resume-data';
import { Mail, Phone, Globe, Linkedin, Github } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export default function ProfessionalTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects } = data;
  
  const renderLink = (url: string | undefined) => {
    if (!url) return null;
    return url.replace(/^(https?:\/\/)?(www\.)?/, '');
  };

  const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <section>
        <h2 className="text-sm font-bold uppercase tracking-widest text-white bg-primary p-2 rounded-t-md -mx-6 px-6">{title}</h2>
        <div className="pt-3 pb-2">
            {children}
        </div>
    </section>
  );

  return (
    <div className="p-6 font-sans text-[10pt] leading-normal bg-white h-full w-full flex gap-6">
      {/* Left Column */}
      <div className="w-2/3 pr-6 border-r border-gray-200">
        <header className="text-left mb-6">
          <h1 className="text-4xl font-bold tracking-tight text-gray-800">{personalInfo.name || 'Your Name'}</h1>
          <p className="text-lg text-primary font-medium">Software Engineer</p>
        </header>

        {summary && (
          <section className="mb-4">
            <p className="text-gray-600 italic">{summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <Section title="Professional Experience">
            <div className="space-y-4">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-base text-gray-800">{exp.company}</h3>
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
          </Section>
        )}

        {projects.length > 0 && (
            <Section title="Projects">
              <div className="space-y-3">
                {projects.map(proj => (
                  <div key={proj.id} className="text-sm">
                    <h3 className="font-semibold text-gray-800">{proj.name}</h3>
                    {proj.url && <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">{renderLink(proj.url)}</a>}
                    {proj.description && <p className="text-xs text-gray-700 mt-1">{proj.description}</p>}
                  </div>
                ))}
              </div>
            </Section>
        )}
      </div>

      {/* Right Column (Sidebar) */}
      <div className="w-1/3">
        <div className="space-y-2 text-xs mb-6">
          {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 text-gray-600 hover:text-primary"><Mail size={12} /> {personalInfo.email}</a>}
          {personalInfo.phone && <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-2 text-gray-600 hover:text-primary"><Phone size={12} /> {personalInfo.phone}</a>}
          {personalInfo.website && <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-600 hover:text-primary"><Globe size={12} /> {renderLink(personalInfo.website)}</a>}
          {personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-600 hover:text-primary"><Linkedin size={12} /> {renderLink(personalInfo.linkedin)}</a>}
          {personalInfo.github && <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-600 hover:text-primary"><Github size={12} /> {renderLink(personalInfo.github)}</a>}
        </div>
        
        {skills.length > 0 && (
          <section className="mb-4">
            <h2 className="font-bold text-primary border-b-2 border-primary pb-1 mb-2">Skills</h2>
            <ul className="list-disc list-outside pl-4 space-y-1 text-sm">
                {skills.map(skill => (
                  <li key={skill}>{skill}</li>
                ))}
            </ul>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2 className="font-bold text-primary border-b-2 border-primary pb-1 mb-2">Education</h2>
            <div className="space-y-3">
              {education.map(edu => (
                <div key={edu.id} className="text-sm">
                  <h3 className="font-semibold text-gray-700">{edu.institution}</h3>
                  <p className="text-gray-600">{edu.degree}</p>
                  <p className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
