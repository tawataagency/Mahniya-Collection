export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  logoBgHex: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const baseUrl = import.meta.env.BASE_URL || '/';
const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

export const BRAND: BrandConfig = {
  id: 'mahniya_collection',
  persianName: 'ماه نیا کالکشن',
  latinName: 'MAHNIYA COLLECTION',
  domainTitle: 'پوشاک زنانه و دخترانه، بافت ترک و استایل پینترستی',
  slogan: 'ظرافت مینیمال، به سبک هر فصل تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی ماه نیا کالکشن برای معرفی دورس، ست‌های ترند و پینترستی، لباس‌های بافت ترک و ترنچ کت با تمرکز بر استایل‌های کژوال، مینیمال، مدرن و پوشاک پاییزه و زمستانه.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، مشخصات، موجودی و قیمت‌ها نمونه هستند.',
  logoUrl: `${normalizedBase}assets/aistudio/564348465_17842864737598914_7708257661884807503_n_d1ee91f8.jpg`,
  logoBgHex: '#fbefe4',
  palette: {
    primary: '#936a4e',
    primaryHover: '#7d573d',
    primarySoft: 'rgba(147, 106, 78, 0.12)',
    secondary: '#5f7458',
    background: '#fdfaf7',
    surface: '#ffffff',
    surfaceAlt: '#f7efe7',
    text: '#2a2018',
    muted: '#726356',
    border: '#eadfd3',
    dark: '#2a2018',
    darkElevated: '#fbf4ec',
  },
  searchKeywords: [
    'ترنچ کت',
    'بافت ترک',
    'دورس اورسایز',
    'ست پینترستی',
    'کاردیگان',
    'شال و کلاه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
