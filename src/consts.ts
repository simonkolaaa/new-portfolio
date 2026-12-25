import { normalizeBasePath, withBasePath } from './core/router';

export const APP_BASE = normalizeBasePath(import.meta.env.BASE_URL);
export const assetUrl = (path: string): string => withBasePath(path, APP_BASE);

export const SITE_URL = 'https://simonkolaaa.github.io/new-portfolio';
export const SITE_TITLE = 'Simon Kola — Software Developer & AI Architect';
export const OWNER_NAME = 'Simon Kola';
export const OWNER_HANDLE = '@simonkolaaa';
export const CONTACT_EMAIL = 'simonkola.lavoro@gmail.com';

export const GITHUB_URL = 'https://github.com/simonkolaaa';
export const GITHUB_USERNAME = 'simonkolaaa';
export const GITHUB_PROFILE_API_URL = 'https://api.github.com/users/simonkolaaa';
export const GITHUB_REPOS_API_URL =
  'https://api.github.com/users/simonkolaaa/repos?sort=pushed&direction=desc&per_page=12';
export const GITHUB_SECONDARY_URL = 'https://github.com/SimonKolaa';
export const INSTAGRAM_URL = 'https://www.instagram.com/simonkolaaa/';
export const ROADMAP_URL = 'https://developer-roadmap-simonkolaa.vercel.app';

export const ARUS_API_URL = 'https://simonkolaaa.pythonanywhere.com/api/arus';
export const CONTACT_API_URL = 'https://simonkolaaa.pythonanywhere.com/api/contact';

export const SHOW_ABOUT = true;
export const SHOW_EXPERIENCE = true;
export const SHOW_WORKS = true;
export const SHOW_GITHUB_REPOS = true;
export const SHOW_TEAM = true;
export const SHOW_SKILLS = true;
export const SHOW_CONTACT = true;
export const SHOW_ARUS_AI = true;
export const SHOW_3D_SCENE = true;
