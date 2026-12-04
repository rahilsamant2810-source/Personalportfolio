import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
  });
}

export function getFileExtension(filename: string): string {
  return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2).toLowerCase();
}

export function isValid3DModel(file: File): boolean {
  const validTypes = ['stl', 'obj', 'gltf', 'glb'];
  const ext = getFileExtension(file.name);
  return validTypes.includes(ext);
}

export function isValidImage(file: File): boolean {
  const validTypes = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
  const ext = getFileExtension(file.name);
  return validTypes.includes(ext) && file.type.startsWith('image/');
}

export function isValidPDF(file: File): boolean {
  return getFileExtension(file.name) === 'pdf' && file.type === 'application/pdf';
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

export const CATEGORY_LABELS: Record<string, string> = {
  uav: 'UAV/Drone',
  embedded: 'Embedded Systems',
  mechanical: 'Mechanical Engineering',
  cad: 'CAD Design',
  electronics: 'Electronics',
  other: 'Other',
  aircraft: 'Aircraft',
  propulsion: 'Propulsion Systems',
  aerodynamics: 'Aerodynamics',
  avionics: 'Avionics',
  drones: 'Drones/UAVs',
  space: 'Space Systems',
  companies: 'Aerospace Companies',
  certification: 'Certification',
  leadership: 'Leadership',
  academic: 'Academic',
  extracurricular: 'Extracurricular',
  cad_skill: 'CAD & Design',
  mechanical_skill: 'Mechanical Engineering',
  embedded_skill: 'Embedded Systems',
  programming: 'Programming',
  soft_skill: 'Soft Skills',
};

export const CATEGORY_COLORS: Record<string, string> = {
  uav: 'bg-sky-500/20 text-sky-400 border-sky-500/30',
  embedded: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  mechanical: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  cad: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  electronics: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
  other: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  aircraft: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  propulsion: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  aerodynamics: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  avionics: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  drones: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  space: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
  companies: 'bg-red-500/20 text-red-400 border-red-500/30',
  certification: 'bg-green-500/20 text-green-400 border-green-500/30',
  leadership: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  academic: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  extracurricular: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
};

export function getCategoryLabel(category: string): string {
  return CATEGORY_LABELS[category] || category;
}

export function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] || CATEGORY_COLORS.other;
}