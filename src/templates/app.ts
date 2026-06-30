export type TemplateFieldType = 'string' | 'number' | 'boolean' | 'timestamp' | 'reference' | 'json';

export type TemplateField = {
  key: string;
  label: string;
  type: TemplateFieldType;
  required?: boolean;
  refTable?: string;
};

export type TemplateTable = {
  key: string;
  label: string;
  order: number;
  fields: TemplateField[];
};

export const appTemplate = {
  key: 'jobportal',
  label: 'Job Portal Workspace',
  tables: [
    {
      key: 'users',
      label: 'Users',
      order: 10,
      fields: [
        { key: 'displayName', label: 'Name', type: 'string', required: true },
        { key: 'email', label: 'Email', type: 'string', required: true },
        { key: 'role', label: 'Role', type: 'string', required: true },
        { key: 'createdAt', label: 'Created', type: 'timestamp', required: true },
        { key: 'updatedAt', label: 'Updated', type: 'timestamp', required: true },
      ],
    },
    {
      key: 'jobs',
      label: 'Job Postings',
      order: 20,
      fields: [
        { key: 'title', label: 'Title', type: 'string', required: true },
        { key: 'companyName', label: 'Company Name', type: 'string', required: true },
        { key: 'location', label: 'Location', type: 'string', required: true },
        { key: 'type', label: 'Job Type', type: 'string', required: true },
        { key: 'salary', label: 'Salary Range', type: 'string', required: true },
        { key: 'category', label: 'Category', type: 'string', required: true },
        { key: 'skills', label: 'Required Skills', type: 'string', required: true },
        { key: 'description', label: 'Description', type: 'string', required: true },
        { key: 'status', label: 'Status', type: 'string', required: true },
        { key: 'applicantsCount', label: 'Applicants Count', type: 'number', required: true },
        { key: 'employerId', label: 'Employer ID', type: 'string', required: true },
        { key: 'createdAt', label: 'Created Date', type: 'string', required: true },
      ],
    },
    {
      key: 'applications',
      label: 'Job Applications',
      order: 30,
      fields: [
        { key: 'jobId', label: 'Job ID', type: 'string', required: true },
        { key: 'jobTitle', label: 'Job Title', type: 'string', required: true },
        { key: 'companyName', label: 'Company Name', type: 'string', required: true },
        { key: 'candidateId', label: 'Candidate ID', type: 'string', required: true },
        { key: 'candidateName', label: 'Candidate Name', type: 'string', required: true },
        { key: 'candidateEmail', label: 'Candidate Email', type: 'string', required: true },
        { key: 'candidatePhone', label: 'Candidate Phone', type: 'string', required: true },
        { key: 'skills', label: 'Skills', type: 'string', required: true },
        { key: 'status', label: 'Status', type: 'string', required: true },
        { key: 'coverLetter', label: 'Cover Letter', type: 'string', required: true },
        { key: 'appliedDate', label: 'Applied Date', type: 'string', required: true },
      ],
    },
    {
      key: 'companies',
      label: 'Companies',
      order: 40,
      fields: [
        { key: 'name', label: 'Company Name', type: 'string', required: true },
        { key: 'industry', label: 'Industry', type: 'string', required: true },
        { key: 'size', label: 'Company Size', type: 'string', required: true },
        { key: 'website', label: 'Website', type: 'string', required: true },
        { key: 'status', label: 'Verification Status', type: 'string', required: true },
        { key: 'jobsCount', label: 'Jobs Count', type: 'number', required: true },
      ],
    },
    {
      key: 'interviews',
      label: 'Interviews',
      order: 50,
      fields: [
        { key: 'appId', label: 'Application ID', type: 'string', required: true },
        { key: 'candidateName', label: 'Candidate Name', type: 'string', required: true },
        { key: 'jobTitle', label: 'Job Title', type: 'string', required: true },
        { key: 'date', label: 'Date', type: 'string', required: true },
        { key: 'timeSlot', label: 'Time Slot', type: 'string', required: true },
        { key: 'status', label: 'Status', type: 'string', required: true },
        { key: 'type', label: 'Interview Type', type: 'string', required: true },
        { key: 'videoLink', label: 'Video Call Link', type: 'string', required: true },
      ],
    },
    {
      key: 'auditLogs',
      label: 'Audit Logs',
      order: 60,
      fields: [
        { key: 'admin', label: 'Admin Email', type: 'string', required: true },
        { key: 'action', label: 'Action Taken', type: 'string', required: true },
        { key: 'timestamp', label: 'Timestamp', type: 'string', required: true },
      ],
    },
    {
      key: 'masterCategories',
      label: 'Job Categories',
      order: 70,
      fields: [
        { key: 'name', label: 'Category Name', type: 'string', required: true },
      ],
    },
    {
      key: 'masterSkills',
      label: 'Job Skills',
      order: 80,
      fields: [
        { key: 'name', label: 'Skill Name', type: 'string', required: true },
      ],
    },
    {
      key: 'permissions',
      label: 'Roles & Permissions',
      order: 90,
      fields: [
        { key: 'roleId', label: 'Role ID', type: 'string', required: true },
        { key: 'roleName', label: 'Role Name', type: 'string', required: true },
        { key: 'isSystem', label: 'Is System Role', type: 'boolean', required: true },
        { key: 'permissions', label: 'Permissions Matrix', type: 'json', required: true },
      ],
    },
  ],
} as const;
