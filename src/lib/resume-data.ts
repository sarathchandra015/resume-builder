import { z } from "zod";

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2);

export const PersonalInfoSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal('')),
  linkedin: z.string().url().optional().or(z.literal('')),
  github: z.string().url().optional().or(z.literal('')),
  address: z.string().optional(),
});

export const ExperienceSchema = z.object({
  id: z.string(),
  company: z.string().min(1, "Company name is required"),
  role: z.string().min(1, "Role is required"),
  startDate: z.string(),
  endDate: z.string(),
  description: z.string().optional(),
});

export const EducationSchema = z.object({
  id: z.string(),
  institution: z.string().min(1, "Institution is required"),
  degree: z.string().min(1, "Degree is required"),
  startDate: z.string(),
  endDate: z.string(),
  description: z.string().optional(),
});

export const ProjectSchema = z.object({
    id: z.string(),
    name: z.string().min(1, "Project name is required"),
    description: z.string().optional(),
    url: z.string().url().optional().or(z.literal('')),
});

export const ResumeSchema = z.object({
  personalInfo: PersonalInfoSchema,
  summary: z.string().optional(),
  experience: z.array(ExperienceSchema),
  education: z.array(EducationSchema),
  skills: z.array(z.string()),
  projects: z.array(ProjectSchema),
});

export type ResumeData = z.infer<typeof ResumeSchema>;
export type ExperienceData = z.infer<typeof ExperienceSchema>;
export type EducationData = z.infer<typeof EducationSchema>;
export type ProjectData = z.infer<typeof ProjectSchema>;


export const initialResumeData: ResumeData = {
  personalInfo: {
    name: "Your Name",
    email: "your.email@example.com",
    phone: "123-456-7890",
    website: "https://your-portfolio.com",
    linkedin: "https://www.linkedin.com/in/yourprofile",
    github: "https://github.com/yourusername",
    address: "Your City, Your State",
  },
  summary:
    "A brief summary of your professional background, skills, and career goals. Tailor this to the job you are applying for.",
  experience: [
    {
      id: generateId(),
      company: "Innovate Inc.",
      role: "Software Engineer",
      startDate: "2020-01",
      endDate: "Present",
      description: "- Developed and maintained web applications using React, Node.js, and TypeScript.\n- Collaborated with cross-functional teams to deliver high-quality software.\n- Improved application performance by 20% through code optimization.",
    },
  ],
  education: [
    {
      id: generateId(),
      institution: "University of Technology",
      degree: "B.S. in Computer Science",
      startDate: "2016-09",
      endDate: "2020-05",
      description: "Relevant coursework: Data Structures, Algorithms, Web Development."
    },
  ],
  projects: [
      {
          id: generateId(),
          name: "AI Resume Builder",
          description: "A web application that uses AI to help users create professional resumes.",
          url: "https://github.com/yourusername/resume-builder"
      }
  ],
  skills: ["React", "TypeScript", "Node.js", "Tailwind CSS", "Next.js", "Problem Solving"],
};
