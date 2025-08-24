import type { ResumeData } from '@/lib/resume-data';
import { Mail, Phone, Globe, Linkedin, Github } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export default function ClassicTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects } = data;
  
  const renderLink = (url: string | undefined) => {
    if (!url) return null;
    return url.replace(/^(https?:\/\/)?(www\.)?/, '');
  };

  return (
    <div className="p-10 font-serif text-[11pt] leading-relaxed bg-white h-full w-full">
      <div className="text-center border-b-2 border-gray-300 pb-4 mb-6">
        <h1 className="text-5xl font-bold tracking-wider text-gray-800">{personalInfo.name || 'Your Name'}</h1>
        <div className="flex items-center justify-center gap-x-4 text-xs mt-3 text-gray-500">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <><span>&bull;</span><span>{personalInfo.phone}</span></>}
            {personalInfo.address && <><span>&bull;</span><span>{personalInfo.address}</span></>}
        </div>
        <div className="flex items-center justify-center gap-x-4 text-xs mt-1 text-gray-500">
            {personalInfo.website && <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{renderLink(personalInfo.website)}</a>}
            {personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{renderLink(personalInfo.linkedin)}</a>}
            {personalInfo.github && <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{renderLink(personalInfo.github)}</a>}
        </div>
      </div>
      
      <div className="space-y-6">
        {summary && (
          <section>
            <h2 className="text-lg font-bold tracking-widest text-primary mb-2">SUMMARY</h2>
            <p className="text-gray-700">{summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <h2 className="text-lg font-bold tracking-widest text-primary mb-2">EXPERIENCE</h2>
            <div className="space-y-4">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-base text-gray-800">{exp.role}</h3>
                    <p className="text-sm text-gray-500">{exp.startDate} - {exp.endDate}</p>
                  </div>
                  <p className="text-base text-gray-600 italic">{exp.company}</p>
                  {exp.description && (
                    <ul className="mt-1 list-disc list-outside pl-5 text-gray-700 space-y-1">
                      {exp.description.split('\n').map((line, i) => line.trim() && <li key={i}>{line.replace(/^- /, '')}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section>
            <h2 className="text-lg font-bold tracking-widest text-primary mb-2">PROJECTS</h2>
            <div className="space-y-4">
              {projects.map(proj => (
                <div key={proj.id}>
                  <h3 className="font-bold text-base text-gray-800">{proj.name}</h3>
                   {proj.url && <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-primary">{renderLink(proj.url)}</a>}
                  {proj.description && <p className="text-gray-700 mt-1">{proj.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2 className="text-lg font-bold tracking-widest text-primary mb-2">EDUCATION</h2>
            <div className="space-y-3">
              {education.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-base text-gray-800">{edu.institution}</h3>
                    <p className="text-sm text-gray-500">{edu.startDate} - {edu.endDate}</p>
                  </div>
                  <p className="text-base text-gray-600 italic">{edu.degree}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h2 className="text-lg font-bold tracking-widest text-primary mb-2">SKILLS</h2>
            <p className="text-gray-700">{skills.join(' &bull; ')}</p>
          </section>
        )}
      </div>
    </div>
  );
}
