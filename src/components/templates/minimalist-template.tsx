import type { ResumeData } from '@/lib/resume-data';

interface TemplateProps {
  data: ResumeData;
}

export default function MinimalistTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects } = data;

  const renderLink = (url: string | undefined) => {
    if (!url) return null;
    return url.replace(/^(https?:\/\/)?(www\.)?/, '');
  };

  const Section: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
    <section className={className}>
      <h2 className="text-[11pt] font-bold uppercase tracking-widest text-gray-500 mb-3">{title}</h2>
      {children}
    </section>
  );

  return (
    <div className="p-12 font-sans text-[10pt] leading-normal bg-white h-full w-full">
      <header className="mb-10">
        <h1 className="text-4xl font-light tracking-wider text-gray-800">{personalInfo.name || 'Your Name'}</h1>
        <div className="text-xs mt-3 text-gray-500 flex flex-wrap items-center gap-x-3 gap-y-1">
          {personalInfo.email && <a href={`mailto:${personalInfo.email}`} className="hover:text-primary">{personalInfo.email}</a>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.website && <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{renderLink(personalInfo.website)}</a>}
          {personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{renderLink(personalInfo.linkedin)}</a>}
          {personalInfo.github && <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary">{renderLink(personalInfo.github)}</a>}
        </div>
      </header>
      
      <div className="space-y-6">
        {summary && (
          <Section title="Summary">
            <p className="text-gray-700">{summary}</p>
          </Section>
        )}

        {experience.length > 0 && (
          <Section title="Experience">
            <div className="space-y-4">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-semibold text-base text-gray-800">{exp.role}</h3>
                        <p className="text-sm text-gray-600">{exp.company}</p>
                    </div>
                    <p className="text-xs text-gray-400 text-right shrink-0 ml-4">{exp.startDate} - {exp.endDate}</p>
                  </div>
                  {exp.description && (
                    <ul className="mt-1.5 list-disc list-outside pl-4 text-gray-700 text-xs space-y-1">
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
                <div key={proj.id}>
                  <h3 className="font-semibold text-base text-gray-800">{proj.name}</h3>
                  {proj.description && <p className="text-sm text-gray-700">{proj.description}</p>}
                  {proj.url && <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">{renderLink(proj.url)}</a>}
                </div>
              ))}
            </div>
          </Section>
        )}

        <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            {education.length > 0 && (
            <Section title="Education" className="col-span-1">
                <div className="space-y-3">
                {education.map(edu => (
                    <div key={edu.id}>
                        <h3 className="font-semibold text-gray-800">{edu.institution}</h3>
                        <p className="text-sm text-gray-600">{edu.degree}</p>
                        <p className="text-xs text-gray-400">{edu.startDate} - {edu.endDate}</p>
                    </div>
                ))}
                </div>
            </Section>
            )}

            {skills.length > 0 && (
            <Section title="Skills" className="col-span-1">
                <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                    <span key={skill} className="text-sm text-gray-700">{skill}{' •'}</span>
                ))}
                </div>
            </Section>
            )}
        </div>

      </div>
    </div>
  );
}
