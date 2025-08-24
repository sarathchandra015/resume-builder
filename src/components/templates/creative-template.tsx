import type { ResumeData } from '@/lib/resume-data';
import { Mail, Phone, Globe, Linkedin, Github, User, Briefcase, GraduationCap, Lightbulb, Star } from 'lucide-react';

interface TemplateProps {
  data: ResumeData;
}

export default function CreativeTemplate({ data }: TemplateProps) {
  const { personalInfo, summary, experience, education, skills, projects } = data;

  const Section: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <section className="mb-6">
      <div className="flex items-center mb-3">
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mr-3">{icon}</div>
        <h2 className="text-xl font-bold text-gray-800 tracking-wide">{title}</h2>
      </div>
      <div className="pl-11 border-l-2 border-primary/20 ml-4">
        <div className="pl-6 pb-2">
            {children}
        </div>
      </div>
    </section>
  );

  return (
    <div className="p-8 font-sans text-[10pt] leading-normal bg-white h-full w-full">
      <header className="text-left mb-8 relative">
        <div className="w-24 h-24 bg-primary/20 rounded-full absolute -top-12 -left-12 z-0"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold tracking-tight text-primary">{personalInfo.name || 'Your Name'}</h1>
          <p className="text-md text-gray-500 mt-1">Professional Profile</p>
        </div>
      </header>
      
      <div className="grid grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="col-span-2 space-y-4">
          {summary && (
            <Section icon={<User size={16} className="text-primary" />} title="About Me">
              <p className="text-gray-600">{summary}</p>
            </Section>
          )}

          {experience.length > 0 && (
            <Section icon={<Briefcase size={16} className="text-primary" />} title="Work Experience">
              <div className="space-y-4">
                {experience.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-semibold text-gray-700">{exp.role}</h3>
                      <p className="text-xs text-gray-400">{exp.startDate} - {exp.endDate}</p>
                    </div>
                    <p className="text-sm text-gray-500 italic">{exp.company}</p>
                    {exp.description && (
                      <ul className="mt-1 list-disc list-outside pl-4 text-gray-600 text-xs space-y-1">
                        {exp.description.split('\n').map((line, i) => line.trim() && <li key={i}>{line.replace(/^- /, '')}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </Section>
          )}

           {projects.length > 0 && (
            <Section icon={<Lightbulb size={16} className="text-primary" />} title="Projects">
              <div className="space-y-3">
                {projects.map(proj => (
                  <div key={proj.id}>
                    <h3 className="font-semibold text-gray-700">{proj.name}</h3>
                    {proj.url && <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">{proj.url}</a>}
                    {proj.description && <p className="text-xs text-gray-600 mt-1">{proj.description}</p>}
                  </div>
                ))}
              </div>
            </Section>
          )}

        </div>

        {/* Sidebar */}
        <div className="col-span-1">
          <div className="bg-gray-50 p-4 rounded-lg">
             <h3 className="font-bold text-gray-800 mb-3">Contact</h3>
             <div className="space-y-2 text-xs text-gray-600">
                {personalInfo.email && <div className="flex items-center gap-2"><Mail size={12} className="text-primary" />{personalInfo.email}</div>}
                {personalInfo.phone && <div className="flex items-center gap-2"><Phone size={12} className="text-primary" />{personalInfo.phone}</div>}
                {personalInfo.website && <div className="flex items-center gap-2"><Globe size={12} className="text-primary" />{personalInfo.website}</div>}
                {personalInfo.linkedin && <div className="flex items-center gap-2"><Linkedin size={12} className="text-primary" />{personalInfo.linkedin}</div>}
                {personalInfo.github && <div className="flex items-center gap-2"><Github size={12} className="text-primary" />{personalInfo.github}</div>}
             </div>
          </div>
          
          {education.length > 0 && (
             <div className="mt-6">
                <Section icon={<GraduationCap size={16} className="text-primary" />} title="Education">
                    <div className="space-y-3">
                    {education.map(edu => (
                      <div key={edu.id} className="text-xs">
                        <h3 className="font-bold text-gray-700">{edu.institution}</h3>
                        <p className="text-gray-600">{edu.degree}</p>
                        <p className="text-gray-500 text-xs">{edu.startDate} - {edu.endDate}</p>
                      </div>
                    ))}
                    </div>
                </Section>
            </div>
          )}

          {skills.length > 0 && (
             <div className="mt-6">
                <Section icon={<Star size={16} className="text-primary" />} title="Skills">
                    <div className="flex flex-wrap gap-1.5">
                    {skills.map(skill => (
                      <span key={skill} className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">{skill}</span>
                    ))}
                  </div>
                </Section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
