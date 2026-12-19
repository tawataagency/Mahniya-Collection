import type { CategoryId } from './categories';

import heroMahniyaImg from '../assets/images/hero_mahniya_collection_1797669070403.jpg';
import trenchCamelImg from '../assets/images/product_trench_camel_1797669070481.jpg';
import turkishKnitCreamImg from '../assets/images/product_turkish_knit_cream_1797669068755.jpg';
import dorsMochaImg from '../assets/images/product_dors_mocha_1797669069519.jpg';
import pinterestSetImg from '../assets/images/product_pinterest_set_1797669072549.jpg';
import autumnCardiganImg from '../assets/images/product_autumn_cardigan_1797669073273.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleHighlightTag {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-autumn-edit',
    eyebrow: 'کالکشن پاییزه و زمستانه ماه نیا',
    title: 'استایل مینیمال، به لطافت پاییز',
    subtitle: 'ترنچ کت‌های کلاسیک، لباس بافت ترک و ست‌های پینترستی در پالت رنگی گرم و نود',
    ctaLabel: 'مشاهده ترنچ کت شتری',
    targetProductId: 'mahniya-trench-camel',
    image: heroMahniyaImg,
    gradientBg: 'from-[#fbf3ea] via-[#f5e9dc] to-[#ead9c6]',
  },
  {
    id: 'slide-turkish-knit',
    eyebrow: 'گزیده‌های گرم فصل سرد',
    title: 'بافت‌های ترک و کاردیگان',
    subtitle: 'پلیورهای گیس‌بافت کرم اوتمیل و کاردیگان‌های دکمه‌چوبی برای لایه‌پوشانی شیک روزمره',
    ctaLabel: 'مشاهده بافت ترک',
    targetCategory: 'knitwear',
    image: turkishKnitCreamImg,
    gradientBg: 'from-[#fcf6ef] via-[#f4eadf] to-[#ebdccb]',
  },
  {
    id: 'slide-pinterest-sets',
    eyebrow: 'ترندهای محبوب پینترستی',
    title: 'ست‌های هماهنگ دو تکه',
    subtitle: 'بلوز کبریتی نرم همراه با شلوار بگ آزاد — راحت، مدرن و آماده برای هر قرار روزانه',
    ctaLabel: 'مشاهده ست‌های ترند',
    targetCategory: 'sets',
    image: pinterestSetImg,
    gradientBg: 'from-[#faf3eb] via-[#f2e6d8] to-[#e8d7c5]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-trench',
    tag: 'استایل پاییزه',
    title: 'ترنچ کت‌های کلاسیک',
    subtitle: 'برش بلند و کوتاه کمربنددار',
    categoryId: 'trench',
    image: trenchCamelImg,
    surfaceGradient: 'from-[#f8efe5] via-[#f1e4d5] to-[#e9d7c4]',
  },
  {
    id: 'quad-knit',
    tag: 'نرم و گرم',
    title: 'بافت ترک و کاردیگان',
    subtitle: 'گیس‌بافت و دکمه‌چوبی',
    categoryId: 'knitwear',
    image: turkishKnitCreamImg,
    surfaceGradient: 'from-[#fbf4ec] via-[#f4eadf] to-[#ecdfd0]',
  },
  {
    id: 'quad-dors',
    tag: 'کژوال روزمره',
    title: 'دورس و هودی اورسایز',
    subtitle: 'رنگ‌های خنثی و مینیمال',
    categoryId: 'sweatshirts',
    image: dorsMochaImg,
    surfaceGradient: 'from-[#f5ece2] via-[#ede0d2] to-[#e4d3c1]',
  },
  {
    id: 'quad-sets',
    tag: 'ترند روز',
    title: 'ست‌های پینترستی',
    subtitle: 'هماهنگی آسان در یک نگاه',
    categoryId: 'sets',
    image: pinterestSetImg,
    surfaceGradient: 'from-[#f9f1e8] via-[#f0e5d8] to-[#e7d8c7]',
  },
];

export const STYLE_TAGS_ROW_1: StyleHighlightTag[] = [
  { id: 'st-min', name: 'Minimal Chic', subtitle: 'سادگی و ظرافت در برش' },
  { id: 'st-pin', name: 'Pinterest Mood', subtitle: 'ست‌های الهام‌گرفته از ترند روز' },
  { id: 'st-turk', name: 'Turkish Knit', subtitle: 'بافت‌های گرم و لطیف ترک' },
  { id: 'st-trench', name: 'Classic Trench', subtitle: 'آیتم ماندگار فصل پاییز' },
  { id: 'st-nude', name: 'Warm Neutrals', subtitle: 'پالت کرم، شتری و موکا' },
  { id: 'st-layer', name: 'Soft Layering', subtitle: 'ترکیب‌بندی هوشمند لباس‌ها' },
];

export const STYLE_TAGS_ROW_2: StyleHighlightTag[] = [
  { id: 'st-casual', name: 'Daily Casual', subtitle: 'راحت برای دانشگاه و کافه' },
  { id: 'st-over', name: 'Oversize Fit', subtitle: 'قواره‌های آزاد و مدرن' },
  { id: 'st-rib', name: 'Ribbed Sets', subtitle: 'ست‌های دو تکه کبریتی' },
  { id: 'st-autumn', name: 'Autumn Edit', subtitle: 'ویترین تخصصی فصل خنک' },
  { id: 'st-card', name: 'Cozy Cardigan', subtitle: 'کاردیگان‌های دکمه‌چوبی' },
  { id: 'st-mah', name: 'Mahniya Style', subtitle: 'انتخاب دخترانه و شیک' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-knitwear',
    title: 'بافت‌های ترک و کاردیگان پاییزه',
    subtitle: 'گرم، لطیف و هماهنگ با شلوارهای بگ و ترنچ کت',
    categoryId: 'knitwear',
    image: autumnCardiganImg,
  },
  {
    id: 'spot-sets',
    title: 'ست‌های ترند و پینترستی',
    subtitle: 'انتخاب‌های دو تکه مینیمال برای استایلی یکدست',
    categoryId: 'sets',
    image: pinterestSetImg,
  },
];
