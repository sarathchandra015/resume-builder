
"use client";

import React, { useState } from 'react';
import type { ResumeData, ExperienceData, EducationData, ProjectData } from '@/lib/resume-data';
import { initialResumeData } from '@/lib/resume-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Trash2, PlusCircle, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface ResumeFormProps {
  data: ResumeData;
  setData: React.Dispatch<React.SetStateAction<ResumeData>>;
}

const generateId = () => Date.now().toString(36) + Math.random().toString(36).substring(2);

export default function ResumeForm({ data, setData }: ResumeFormProps) {
  const [newSkill, setNewSkill] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const keys = name.split('.');
    
    setData(prevData => {
      let current = prevData;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return { ...prevData };
    });
  };

  const handleDynamicChange = (section: 'experience' | 'education' | 'projects', id: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prevData => ({
      ...prevData,
      [section]: prevData[section].map(item =>
        item.id === id ? { ...item, [name]: value } : item
      ),
    }));
  };
  
  const addDynamicItem = (section: 'experience' | 'education' | 'projects') => {
    let newItem;
    if (section === 'experience') {
        newItem = { id: generateId(), company: '', role: '', startDate: '', endDate: '', description: '' };
    } else if (section === 'education') {
        newItem = { id: generateId(), institution: '', degree: '', startDate: '', endDate: '', description: '' };
    } else {
        newItem = { id: generateId(), name: '', description: '', url: '' };
    }
    
    setData(prevData => ({
      ...prevData,
      [section]: [...prevData[section], newItem],
    }));
  };

  const removeDynamicItem = (section: 'experience' | 'education' | 'projects', id: string) => {
    setData(prevData => ({
      ...prevData,
      [section]: prevData[section].filter(item => item.id !== id),
    }));
  };

  const handleAddSkill = () => {
    if (newSkill.trim() !== '' && !data.skills.includes(newSkill.trim())) {
      setData(prev => ({ ...prev, skills: [...prev.skills, newSkill.trim()] }));
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setData(prev => ({ ...prev, skills: prev.skills.filter(skill => skill !== skillToRemove) }));
  };

  return (
    <div className="space-y-8">
       <div className="flex flex-wrap gap-2 justify-between items-center">
        <h1 className="text-2xl sm:text-3xl font-bold font-headline">Your Resume Details</h1>
      </div>

      <Accordion type="multiple" defaultValue={['personal', 'experience']} className="w-full">
        <AccordionItem value="personal">
          <AccordionTrigger className="text-xl font-semibold">Personal Information</AccordionTrigger>
          <AccordionContent className="space-y-4 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><Label htmlFor="name">Full Name</Label><Input id="name" name="personalInfo.name" value={data.personalInfo.name} onChange={handleChange} /></div>
              <div><Label htmlFor="email">Email</Label><Input id="email" name="personalInfo.email" type="email" value={data.personalInfo.email} onChange={handleChange} /></div>
              <div><Label htmlFor="phone">Phone</Label><Input id="phone" name="personalInfo.phone" value={data.personalInfo.phone} onChange={handleChange} /></div>
              <div><Label htmlFor="address">Address</Label><Input id="address" name="personalInfo.address" value={data.personalInfo.address} onChange={handleChange} /></div>
              <div><Label htmlFor="website">Website/Portfolio</Label><Input id="website" name="personalInfo.website" value={data.personalInfo.website} onChange={handleChange} /></div>
              <div><Label htmlFor="linkedin">LinkedIn</Label><Input id="linkedin" name="personalInfo.linkedin" value={data.personalInfo.linkedin} onChange={handleChange} /></div>
              <div className="md:col-span-2"><Label htmlFor="github">GitHub</Label><Input id="github" name="personalInfo.github" value={data.personalInfo.github} onChange={handleChange} /></div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="summary">
          <AccordionTrigger className="text-xl font-semibold">Summary</AccordionTrigger>
          <AccordionContent className="space-y-4 pt-4">
            <Label htmlFor="summary">Professional Summary</Label>
            <Textarea id="summary" name="summary" value={data.summary} onChange={handleChange} rows={5} placeholder="A brief summary of your career..."/>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="experience">
          <AccordionTrigger className="text-xl font-semibold">Work Experience</AccordionTrigger>
          <AccordionContent className="space-y-6 pt-4">
            {data.experience.map((exp, index) => (
              <Card key={exp.id} className="relative">
                <CardHeader><CardTitle>Experience #{index + 1}</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div><Label>Company</Label><Input name="company" value={exp.company} onChange={e => handleDynamicChange('experience', exp.id, e)} /></div>
                    <div><Label>Role / Position</Label><Input name="role" value={exp.role} onChange={e => handleDynamicChange('experience', exp.id, e)} /></div>
                    <div><Label>Start Date</Label><Input name="startDate" placeholder="e.g., 2020-01" value={exp.startDate} onChange={e => handleDynamicChange('experience', exp.id, e)} /></div>
                    <div><Label>End Date</Label><Input name="endDate" placeholder="e.g., Present" value={exp.endDate} onChange={e => handleDynamicChange('experience', exp.id, e)} /></div>
                  </div>
                  <div>
                    <Label>Description</Label>
                    <Textarea name="description" value={exp.description} onChange={e => handleDynamicChange('experience', exp.id, e)} rows={4} placeholder="Describe your responsibilities and achievements..." />
                  </div>
                  <Button variant="destructive" size="sm" className="absolute top-4 right-4" onClick={() => removeDynamicItem('experience', exp.id)}><Trash2 className="h-4 w-4" /></Button>
                </CardContent>
              </Card>
            ))}
            <Button variant="outline" onClick={() => addDynamicItem('experience')}><PlusCircle className="mr-2 h-4 w-4"/> Add Experience</Button>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="projects">
            <AccordionTrigger className="text-xl font-semibold">Projects</AccordionTrigger>
            <AccordionContent className="space-y-6 pt-4">
                {data.projects.map((proj, index) => (
                    <Card key={proj.id} className="relative">
                        <CardHeader><CardTitle>Project #{index + 1}</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div><Label>Project Name</Label><Input name="name" value={proj.name} onChange={e => handleDynamicChange('projects', proj.id, e)} /></div>
                                <div><Label>Project URL</Label><Input name="url" value={proj.url} onChange={e => handleDynamicChange('projects', proj.id, e)} /></div>
                            </div>
                            <div>
                                <Label>Description</Label>
                                <Textarea name="description" value={proj.description} onChange={e => handleDynamicChange('projects', proj.id, e)} rows={3} placeholder="Describe your project..."/>
                            </div>
                            <Button variant="destructive" size="sm" className="absolute top-4 right-4" onClick={() => removeDynamicItem('projects', proj.id)}><Trash2 className="h-4 w-4" /></Button>
                        </CardContent>
                    </Card>
                ))}
                <Button variant="outline" onClick={() => addDynamicItem('projects')}><PlusCircle className="mr-2 h-4 w-4" /> Add Project</Button>
            </AccordionContent>
        </AccordionItem>

        <AccordionItem value="education">
          <AccordionTrigger className="text-xl font-semibold">Education</AccordionTrigger>
          <AccordionContent className="space-y-6 pt-4">
            {data.education.map((edu, index) => (
               <Card key={edu.id} className="relative">
                <CardHeader><CardTitle>Education #{index + 1}</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div><Label>Institution</Label><Input name="institution" value={edu.institution} onChange={e => handleDynamicChange('education', edu.id, e)} /></div>
                      <div><Label>Degree / Certificate</Label><Input name="degree" value={edu.degree} onChange={e => handleDynamicChange('education', edu.id, e)} /></div>
                      <div><Label>Start Date</Label><Input name="startDate" placeholder="e.g., 2016-09" value={edu.startDate} onChange={e => handleDynamicChange('education', edu.id, e)} /></div>
                      <div><Label>End Date</Label><Input name="endDate" placeholder="e.g., 2020-05" value={edu.endDate} onChange={e => handleDynamicChange('education', edu.id, e)} /></div>
                  </div>
                  <div>
                    <Label>Description</Label>
                    <Textarea name="description" value={edu.description} onChange={e => handleDynamicChange('education', edu.id, e)} rows={2} placeholder="Relevant coursework, activities, honors..." />
                  </div>
                  <Button variant="destructive" size="sm" className="absolute top-4 right-4" onClick={() => removeDynamicItem('education', edu.id)}><Trash2 className="h-4 w-4" /></Button>
                 </CardContent>
              </Card>
            ))}
            <Button variant="outline" onClick={() => addDynamicItem('education')}><PlusCircle className="mr-2 h-4 w-4"/> Add Education</Button>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="skills">
          <AccordionTrigger className="text-xl font-semibold">Skills</AccordionTrigger>
          <AccordionContent className="space-y-4 pt-4">
            <div className="flex gap-2">
              <Input
                value={newSkill}
                onChange={e => setNewSkill(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddSkill()}
                placeholder="Add a new skill"
              />
              <Button onClick={handleAddSkill}>Add</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.skills.map(skill => (
                <Badge key={skill} variant="secondary" className="text-sm">
                  {skill}
                  <button onClick={() => handleRemoveSkill(skill)} className="ml-2 rounded-full hover:bg-muted-foreground/20 p-0.5">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
