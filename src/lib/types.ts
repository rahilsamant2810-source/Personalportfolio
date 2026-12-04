export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin';
  created_at: string;
}

export interface Profile {
  id: string;
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  linkedin: string;
  github: string;
  location: string;
  education: string;
  field: string;
  avatar_url?: string;
  updated_at: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  organization: string;
  date: string;
  icon: string;
  category: 'certification' | 'leadership' | 'academic' | 'extracurricular';
  is_published: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  expiry_date?: string;
  credential_id?: string;
  verification_url?: string;
  image_url?: string;
  pdf_url?: string;
  description: string;
  skills: string[];
  is_published: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  long_description?: string;
  category: 'uav' | 'embedded' | 'mechanical' | 'cad' | 'electronics' | 'other';
  technologies: string[];
  images: string[];
  video_url?: string;
  github_url?: string;
  live_url?: string;
  cad_models: CadModel[];
  status: 'completed' | 'in-progress' | 'planned';
  featured: boolean;
  start_date: string;
  end_date?: string;
  is_published: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface CadModel {
  id: string;
  project_id: string;
  name: string;
  description: string;
  file_url: string;
  file_type: 'stl' | 'obj' | 'gltf' | 'glb';
  thumbnail_url?: string;
  category: 'aircraft' | 'drone' | 'engine' | 'mechanical' | 'structural' | 'other';
  dimensions?: {
    x: number;
    y: number;
    z: number;
  };
  is_published: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'cad' | 'mechanical' | 'embedded' | 'programming' | 'soft' | 'other';
  proficiency: number;
  icon?: string;
  description?: string;
  is_published: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface AviationInterest {
  id: string;
  title: string;
  description: string;
  category: 'aircraft' | 'propulsion' | 'aerodynamics' | 'avionics' | 'drones' | 'space' | 'companies';
  tags: string[];
  image_url?: string;
  external_url?: string;
  is_published: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface AdminStats {
  total_achievements: number;
  total_certifications: number;
  total_projects: number;
  total_cad_models: number;
  total_skills: number;
  total_aviation_interests: number;
  published_content: number;
  draft_content: number;
}

export type ContentType = 'achievements' | 'certifications' | 'projects' | 'cad_models' | 'skills' | 'aviation_interests' | 'profile';

export interface UploadResponse {
  url: string;
  path: string;
  error?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}