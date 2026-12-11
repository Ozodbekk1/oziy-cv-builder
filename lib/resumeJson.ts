import { z } from 'zod';
import type { ResumeData } from '@/components/resume/templates/types';

const text = z.string().default('');

const resumeJsonSchema = z.object({
  personalDetails: z.object({
    fullName: text,
    email: text,
    phone: text,
    linkedin: text,
    github: text,
    website: text,
    location: text,
    photo: z.string().optional(),
  }).default({}),
  jobTitle: text,
  objective: text,
  workExperience: z.array(z.object({
    jobTitle: text,
    companyName: text,
    location: text,
    startDate: text,
    endDate: text,
    description: text,
  }).passthrough()).default([]),
  education: z.array(z.object({
    degree: text,
    institution: text,
    location: text,
    startDate: text,
    endDate: text,
    gpa: z.string().optional(),
    description: text,
  }).passthrough()).default([]),
  skills: z.array(z.object({
    skillType: z.enum(['group', 'individual']).optional(),
    category: text,
    skills: text,
    skill: text,
  }).passthrough()).default([]),
  projects: z.array(z.object({
    projectName: text,
    description: text,
    link: text,
  }).passthrough()).default([]),
  languages: z.array(z.object({
    language: text,
    proficiency: text,
  }).passthrough()).default([]),
  certifications: z.array(z.object({
    certificationName: text,
    issuingOrganization: text,
    issueDate: text,
  }).passthrough()).default([]),
  customSections: z.array(z.object({
    sectionTitle: text,
    content: text,
  }).passthrough()).default([]),
  accentColor: z.string().optional(),
  fontFamily: z.string().optional(),
  sectionOrder: z.array(z.string()).optional(),
  showIcons: z.boolean().optional(),
  showPhoto: z.boolean().optional(),
  editorMode: z.enum(['visual', 'latex']).optional(),
  latexContent: z.string().optional(),
  margins: z.enum(['normal', 'narrow']).optional(),
  customMargins: z.object({
    top: z.number(),
    bottom: z.number(),
    left: z.number(),
    right: z.number(),
  }).optional(),
  template: z.string().optional(),
  pageFormat: z.enum(['a4', 'letter']).optional(),
}).passthrough();

export function parseResumeJson(source: string): ResumeData {
  let input: unknown;
  try {
    input = JSON.parse(source);
  } catch {
    throw new Error('Invalid JSON. Check the quotes, commas, and brackets.');
  }

  const result = resumeJsonSchema.safeParse(input);
  if (!result.success) {
    const issue = result.error.issues[0];
    const location = issue.path.length ? issue.path.join('.') : 'resume';
    throw new Error(`Invalid resume data at "${location}": ${issue.message}`);
  }

  const resume = result.data;
  const content = [
    ...Object.values(resume.personalDetails),
    resume.jobTitle,
    resume.objective,
    ...resume.workExperience.flatMap((item) => Object.values(item)),
    ...resume.education.flatMap((item) => Object.values(item)),
    ...resume.skills.flatMap((item) => Object.values(item)),
    ...resume.projects.flatMap((item) => Object.values(item)),
    ...resume.languages.flatMap((item) => Object.values(item)),
    ...resume.certifications.flatMap((item) => Object.values(item)),
    ...resume.customSections.flatMap((item) => Object.values(item)),
  ];
  if (!content.some((value) => typeof value === 'string' && value.trim())) {
    throw new Error('The JSON is valid, but it does not contain any resume details.');
  }

  return resume;
}
