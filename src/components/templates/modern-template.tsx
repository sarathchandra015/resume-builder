import type { ResumeData } from '@/lib/resume-data';
import { Mail, Phone, Globe, Linkedin, Github } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export default function ModernTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects } = data;

  const renderLink = (url: string | undefined) => {
    if (!url) return null;
    return url.replace(/^(https?:\/\/)?(www\.)?/, '');
  };

  return (
    <div className="p-8 font-sans text-[10pt] leading-normal bg-white h-full w-full flex gap-8">
      {/* Left Column */}
      <div className="w-1/3 bg-gray-100 p-6 rounded-l-lg">
        <h1 className="text-3xl font-bold text-gray-800">{personalInfo.name || 'Your Name'}</h1>
        <p className="text-sm text-primary font-medium mt-1">Aspiring Professional</p>

        <div className="mt-6 space-y-4 text-xs">
          {personalInfo.email && <div className="flex items-center gap-2 text-gray-600"><Mail size={14} className="text-primary" />{personalInfo.email}</div>}
          {personalInfo.phone && <div className="flex items-center gap-2 text-gray-600"><Phone size={14} className="text-primary" />{personalInfo.phone}</div>}
          {personalInfo.website && <div className="flex items-center gap-2 text-gray-600"><Globe size={14} className="text-primary" />{renderLink(personalInfo.website)}</div>}
          {personalInfo.linkedin && <div className="flex items-center gap-2 text-gray-600"><Linkedin size={14} className="text-primary" />{renderLink(personalInfo.linkedin)}</div>}
          {personalInfo.github && <div className="flex items-center gap-2 text-gray-600"><Github size={14} className="text-primary" />{renderLink(personalInfo.github)}</div>}
        </div>

        {skills.length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-gray-800 border-b-2 border-primary pb-1">Skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill} className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded">{skill}</span>
              ))}
            </div>
          </div>
        )}

        {education.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-gray-800 border-b-2 border-primary pb-1">Education</h2>
              <div className="mt-3 space-y-3">
                {education.map(edu => (
                  <div key={edu.id} className="text-xs">
                    <h3 className="font-bold text-gray-700">{edu.institution}</h3>
                    <p className="text-gray-600">{edu.degree}</p>
                    <p className="text-gray-500">{edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
      </div>

      {/* Right Column */}
      <div className="w-2/3 py-6 pr-6">
        {summary && (
          <section>
            <h2 className="text-xl font-bold uppercase tracking-wider text-primary">Summary</h2>
            <div className="w-16 border-b-2 border-primary mt-1 mb-3"></div>
            <p className="text-gray-700 text-sm">{summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mt-6">
            <h2 className="text-xl font-bold uppercase tracking-wider text-primary">Experience</h2>
            <div className="w-16 border-b-2 border-primary mt-1 mb-3"></div>
            <div className="space-y-4">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-gray-800 text-base">{exp.role}</h3>
                    <p className="text-xs text-gray-500">{exp.startDate} - {exp.endDate}</p>
                  </div>
                  <p className="text-sm text-gray-600 italic">{exp.company}</p>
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

        {projects.length > 0 && (
            <section className="mt-6">
              <h2 className="text-xl font-bold uppercase tracking-wider text-primary">Projects</h2>
               <div className="w-16 border-b-2 border-primary mt-1 mb-3"></div>
              <div className="space-y-3">
                {projects.map(proj => (
                  <div key={proj.id}>
                     <h3 className="font-semibold text-gray-800">{proj.name}</h3>
                    {proj.description && <p className="text-xs text-gray-700 mt-1">{proj.description}</p>}
                    {proj.url && <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">{renderLink(proj.url)}</a>}
                  </div>
                ))}
              </div>
            </section>
          )}

      </div>
    </div>
  );
}
