export type CategoryId =
  | 'all'
  | 'sweatshirts'
  | 'knitwear'
  | 'sets'
  | 'trench'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک پاییزه و زمستانه نمونه در فروشگاه ماه نیا کالکشن',
  },
  {
    id: 'sweatshirts',
    title: 'دورس و هودی',
    shortTitle: 'دورس',
    description: 'دورس‌های پنبه اورسایز و هودی‌های کژوال مینیمال با رنگ‌های نود',
  },
  {
    id: 'knitwear',
    title: 'بافت ترک و کاردیگان',
    shortTitle: 'بافت ترک',
    description: 'بافت‌های یقه اسکی گیس‌بافت ترک و کاردیگان‌های دکمه‌چوبی پاییزه',
  },
  {
    id: 'sets',
    title: 'ست‌های پینترستی',
    shortTitle: 'ست ترند',
    description: 'ست‌های دو تکه کبریتی و شلوارهای بگ هماهنگ برای استایل روزمره شیک',
  },
  {
    id: 'trench',
    title: 'ترنچ کت',
    shortTitle: 'ترنچ کت',
    description: 'ترنچ کت‌های بلند کمربنددار و مدل‌های کوتاه کلاسیک پاییزه',
  },
  {
    id: 'accessories',
    title: 'شال و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'ست شال و کلاه بافتنی زمستانه هماهنگ با پالت رنگی فصل سرد',
  },
];
