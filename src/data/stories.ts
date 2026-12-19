import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'coat'
  | 'sparkles'
  | 'shirt'
  | 'layers'
  | 'scarf'
  | 'shopping'
  | 'heart'
  | 'sun';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-trench',
    title: 'ترنچ کت',
    icon: 'coat',
    badge: 'جدید',
    slides: [
      {
        id: 'st-trench-1',
        headline: 'ترنچ کت کلاسیک کمربنددار شتری',
        caption: 'انتخاب همیشگی پاییز برای لایه‌پوشانی روی بافت‌های کرم و شلوارهای بگ.',
        accentLabel: 'استایل پاییزه',
        targetProductId: 'mahniya-trench-camel',
        gradientClass: 'from-[#fbf3ea] via-[#f4e7d8] to-[#ebd9c6]',
      },
      {
        id: 'st-trench-2',
        headline: 'انتخاب سایز و رنگ در صفحه محصول',
        caption: 'وضعیت موجودی نمونه هر سایز و رنگ را پیش از افزودن به سبد خرید بررسی کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'mahniya-trench-camel',
        gradientClass: 'from-[#fdf8f2] via-[#f5eade] to-[#ecdbc9]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت ترک',
    icon: 'sparkles',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-knit-1',
        headline: 'پلیور گیس‌بافت یقه اسکی کرم',
        caption: 'بافت برجسته، نرم و گرم در رنگ اوتمیل — هماهنگ با پالت رنگی مینیمال ماه نیا.',
        accentLabel: 'گزیده فصل',
        targetProductId: 'mahniya-turkish-knit',
        gradientClass: 'from-[#fcf6ee] via-[#f3e9dc] to-[#e9daca]',
      },
    ],
  },
  {
    id: 'story-sets',
    title: 'ست پینترستی',
    icon: 'layers',
    badge: 'ترند',
    slides: [
      {
        id: 'st-sets-1',
        headline: 'ست دو تکه کبریتی کرم‌شنی',
        caption: 'ترکیب آماده بلوز آزاد و شلوار بگ کمرکش برای یک استایل شیک بدون دردسر.',
        accentLabel: 'استایل یکدست',
        targetProductId: 'mahniya-pinterest-set',
        gradientClass: 'from-[#faf2e8] via-[#f1e4d5] to-[#e6d5c1]',
      },
    ],
  },
  {
    id: 'story-dors',
    title: 'دورس ساده',
    icon: 'shirt',
    slides: [
      {
        id: 'st-dors-1',
        headline: 'دورس اورسایز پنبه رنگ موکا گرم',
        caption: 'قواره آزاد و لطیف برای روزهای خنک، دانشگاه و استایل کژوال مینیمال.',
        accentLabel: 'کژوال روزمره',
        targetProductId: 'mahniya-dors-mocha',
        gradientClass: 'from-[#f8efe5] via-[#efe1d2] to-[#e5d4c2]',
      },
    ],
  },
  {
    id: 'story-cardigan',
    title: 'کاردیگان',
    icon: 'heart',
    slides: [
      {
        id: 'st-card-1',
        headline: 'کاردیگان بافت دکمه‌چوبی اسپرسو',
        caption: 'ایده‌آل برای ست‌کردن روی شومیز سفید یا تیشرت‌های پایه کرم.',
        accentLabel: 'لایه‌پوشانی گرم',
        targetProductId: 'mahniya-autumn-cardigan',
        gradientClass: 'from-[#faf3eb] via-[#f2e6d8] to-[#e7d7c5]',
      },
    ],
  },
  {
    id: 'story-scarf',
    title: 'شال و کلاه',
    icon: 'scarf',
    slides: [
      {
        id: 'st-scarf-1',
        headline: 'ست شال ریشه‌دار و کلاه زمستانه',
        caption: 'تکمیل‌کننده پالت کرم و موکا برای روزهای سردتر پاییز و زمستان.',
        accentLabel: 'اکسسوری فصلی',
        targetProductId: 'mahniya-scarf-beanie',
        gradientClass: 'from-[#fdf7f0] via-[#f4e8db] to-[#ebd9c7]',
      },
    ],
  },
  {
    id: 'story-cropped',
    title: 'ترنچ کوتاه',
    icon: 'sun',
    slides: [
      {
        id: 'st-ctrench-1',
        headline: 'ترنچ کت کوتاه با کمربند مینیمال',
        caption: 'استایل جوان‌پسند برای هماهنگی با شلوارهای بگ کمر بلند.',
        accentLabel: 'ترند پاییز',
        targetProductId: 'mahniya-cropped-trench',
        gradientClass: 'from-[#fbf4ec] via-[#f3e8dc] to-[#e8dacb]',
      },
    ],
  },
  {
    id: 'story-pants',
    title: 'شلوار بگ',
    icon: 'shopping',
    slides: [
      {
        id: 'st-pants-1',
        headline: 'شلوار بگ پیلی‌دار کتان بژ گرم',
        caption: 'پایه ثابت کمد مینیمال برای ترکیب با پلیور، دورس و کاردیگان.',
        accentLabel: 'استایل پایه',
        targetProductId: 'mahniya-wide-pants',
        gradientClass: 'from-[#f9f2ea] via-[#f1e6da] to-[#e8d9c9]',
      },
    ],
  },
];
