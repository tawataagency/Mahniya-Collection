import type { CategoryId } from './categories';

import dorsMochaImg from '../assets/images/product_dors_mocha_1797669069519.jpg';
import turkishKnitCreamImg from '../assets/images/product_turkish_knit_cream_1797669068755.jpg';
import trenchCamelImg from '../assets/images/product_trench_camel_1797669070481.jpg';
import pinterestSetImg from '../assets/images/product_pinterest_set_1797669072549.jpg';
import autumnCardiganImg from '../assets/images/product_autumn_cardigan_1797669073273.jpg';
import hoodieMinimalSvg from '../assets/images/product_hoodie_minimal.svg';
import scarfSetSvg from '../assets/images/product_scarf_set.svg';
import widePantsSvg from '../assets/images/product_wide_pants.svg';
import croppedTrenchSvg from '../assets/images/product_cropped_trench.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'mahniya-trench-camel',
    title: 'ترنچ کت بلند کلاسیک کمربنددار رنگ شتری (نمونه)',
    englishModel: 'Classic Camel Trench Coat',
    brandName: 'Mahniya Collection',
    categoryId: 'trench',
    categoryLabel: 'ترنچ کت',
    image: trenchCamelImg,
    gallery: [trenchCamelImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پینترستی',
    bestSellerRank: 1,
    shortDescription:
      'ترنچ کت دو ردیف دکمه لاک‌پشتی با برش مینیمال و کمربند پارچه‌ای؛ مناسب لایه‌پوشانی پاییزی و استایل روزمره.',
    fullDescription:
      'این مدل ترنچ کت به‌صورت نمونه برای نمایش تجربه انتخاب رنگ و سایز در ماه نیا کالکشن قرار داده شده است. ایستایی مرتب روی شانه، دکمه‌های گرم لاک‌پشتی و قد بلند کلاسیک، آن را به گزینه‌ای ساده برای ست‌کردن روی بافت‌های کرم و شلوارهای بگ تبدیل می‌کند. اطلاعات فنی، موجودی و قیمت نمایشی هستند.',
    variants: [
      {
        id: 'trench-camel-sm',
        label: 'شتری کلاسیک · سایز S / M',
        colorName: 'شتری کلاسیک',
        colorHex: '#b8946e',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'S / M (مناسب ۳۶ تا ۴۰)',
        price: 2980000,
        originalPrice: 3350000,
        stock: 6,
        image: trenchCamelImg,
      },
      {
        id: 'trench-camel-lxl',
        label: 'شتری کلاسیک · سایز L / XL',
        colorName: 'شتری کلاسیک',
        colorHex: '#b8946e',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'L / XL (مناسب ۴۲ تا ۴۶)',
        price: 2980000,
        originalPrice: 3350000,
        stock: 4,
        image: trenchCamelImg,
      },
      {
        id: 'trench-sand-sm',
        label: 'کرم شنی · سایز S / M',
        colorName: 'کرم شنی',
        colorHex: '#d9c8b4',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'S / M (مناسب ۳۶ تا ۴۰)',
        price: 3050000,
        stock: 0,
        image: trenchCamelImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'گاباردین کتان لطیف با آستر سبک' },
      { label: 'قواره / تن‌خور', value: 'راسته نیمه‌آزاد، مناسب لایه‌پوشانی' },
      { label: 'قد کار (نمونه)', value: 'حدود ۱۱۵ سانتی‌متر' },
      { label: 'نحوه بسته شدن', value: 'دو ردیف دکمه لاک‌پشتی همراه کمربند' },
      { label: 'فصل مناسب', value: 'پاییز و اوایل بهار' },
      { label: 'نگهداری پیشنهادی', value: 'خشکشویی ملایم یا اتوکشی بخار با دمای کم' },
    ],
    faqs: [
      {
        question: 'این ترنچ کت روی لباس بافت ضخیم هم راحت قرار می‌گیرد؟',
        answer: 'در طراحی این مدل نمونه قواره نیمه‌آزاد در نظر گرفته شده تا روی بافت‌های یقه اسکی و دورس‌های روزمره آزادی حرکت حفظ شود.',
      },
      {
        question: 'آیا سایزها و قیمت‌ها قطعی هستند؟',
        answer: 'خیر، این صفحه پیش‌نمایش فروشگاهی است و سایزها، قیمت‌ها و موجودی نمایشی هستند.',
      },
    ],
  },
  {
    id: 'mahniya-turkish-knit',
    title: 'پلیور بافت ترک یقه اسکی گیس‌بافت رنگ کرم (نمونه)',
    englishModel: 'Turkish Cable-Knit Sweater',
    brandName: 'Mahniya Collection',
    categoryId: 'knitwear',
    categoryLabel: 'بافت ترک و کاردیگان',
    image: turkishKnitCreamImg,
    gallery: [turkishKnitCreamImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'بافت ترک',
    bestSellerRank: 2,
    shortDescription:
      'بافت گرم و لطیف با نقوش برجسته گیس‌بافت و یقه اسکی ایستاده در تناژ کرم اوتمیل.',
    fullDescription:
      'مدل نمایشی پلیور بافت ترک با الهام از استایل‌های دنج پینترستی انتخاب شده است. بافت برجسته و رنگ کرم استخوانی به‌راحتی زیر ترنچ کت‌های شتری و قهوه‌ای ست می‌شود. مشخصات پارچه و وضعیت انبار در این پیش‌نمایش جنبه نمونه دارند.',
    variants: [
      {
        id: 'knit-oat-free',
        label: 'کرم اوتمیل · فری‌سایز',
        colorName: 'کرم اوتمیل',
        colorHex: '#e6d8c3',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۲)',
        price: 1790000,
        originalPrice: 2050000,
        stock: 9,
        image: turkishKnitCreamImg,
      },
      {
        id: 'knit-mocha-free',
        label: 'موکا روشن · فری‌سایز',
        colorName: 'موکا روشن',
        colorHex: '#9c7c63',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۲)',
        price: 1790000,
        stock: 5,
        image: turkishKnitCreamImg,
      },
    ],
    specs: [
      { label: 'طرح بافت', value: 'گیس‌بافت برجسته به همراه کشباف یقه و سرآستین' },
      { label: 'جنس الیاف (نمونه)', value: 'ترکیب اکریلیک لطیف و نخ گرم پاییزه' },
      { label: 'نوع یقه', value: 'یقه اسکی تاشو گرم' },
      { label: 'قد کار (نمونه)', value: 'حدود ۶۴ سانتی‌متر' },
      { label: 'راهنمای شست‌وشو', value: 'شست‌وشو با آب سرد و خشک‌کردن روی سطح صاف' },
    ],
    faqs: [
      {
        question: 'بهترین روش نگهداری لباس بافت ترک چیست؟',
        answer: 'برای جلوگیری از تغییر فرم سرشانه و کش آمدن قد، بافت‌ها را تاشده در کمد قرار دهید و پس از شست‌وشوی ملایم به‌صورت افقی خشک کنید.',
      },
    ],
  },
  {
    id: 'mahniya-pinterest-set',
    title: 'ست دو تکه پینترستی کبریتی کرم‌شنی (نمونه)',
    englishModel: 'Ribbed Two-Piece Casual Set',
    brandName: 'Mahniya Collection',
    categoryId: 'sets',
    categoryLabel: 'ست‌های پینترستی',
    image: pinterestSetImg,
    gallery: [pinterestSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ست هماهنگ بلوز بافت کبریتی آزاد و شلوار بگ کمرکش؛ استایل راحت، مینیمال و ترند برای بیرون و دورهمی.',
    fullDescription:
      'این ست دو تکه نمایشی یکی از ترکیب‌های محبوب در استایل‌های پینترستی است که دغدغه هماهنگ‌کردن بالاتنه و پایین‌تنه را برطرف می‌کند. بافت راه‌راه عمودی فرم مرتبی به تن‌خور می‌دهد و در کنار کت‌های بلند یا بوت‌های نود بسیار شیک دیده می‌شود.',
    variants: [
      {
        id: 'set-sand-1',
        label: 'کرم شنی · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'کرم شنی',
        colorHex: '#cbb59c',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 2450000,
        originalPrice: 2790000,
        stock: 7,
        image: pinterestSetImg,
      },
      {
        id: 'set-sand-2',
        label: 'کرم شنی · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'کرم شنی',
        colorHex: '#cbb59c',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'سایز ۲ (مناسب ۴۲ تا ۴۶)',
        price: 2450000,
        stock: 4,
        image: pinterestSetImg,
      },
      {
        id: 'set-espresso-1',
        label: 'قهوه‌ای موکا · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'قهوه‌ای موکا',
        colorHex: '#6e5240',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'سایز ۱ (مناسب ۳۶ تا ۴۰)',
        price: 2490000,
        stock: 3,
        image: pinterestSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'بلوز یقه گرد آستین‌بلند + شلوار بگ کمرکش' },
      { label: 'جنس پارچه (نمونه)', value: 'بافت کبریتی نرم و کشسان' },
      { label: 'قد شلوار (نمونه)', value: 'حدود ۱۰۳ سانتی‌متر' },
      { label: 'سبک استایل', value: 'کژوال، مینیمال و ترند پینترستی' },
      { label: 'فصل مناسب', value: 'پاییز، زمستان و روزهای خنک' },
    ],
    faqs: [
      {
        question: 'آیا بلوز و شلوار این ست به‌صورت جداگانه هم فروخته می‌شوند؟',
        answer: 'در این پیش‌نمایش، محصول به‌صورت ست کامل دو تکه قیمت‌گذاری شده تا تجربه انتخاب سایز ست بررسی شود.',
      },
    ],
  },
  {
    id: 'mahniya-dors-mocha',
    title: 'دورس اورسایز پنبه ساده رنگ موکا گرم (نمونه)',
    englishModel: 'Minimal Oversize Sweatshirt',
    brandName: 'Mahniya Collection',
    categoryId: 'sweatshirts',
    categoryLabel: 'دورس و هودی',
    image: dorsMochaImg,
    gallery: [dorsMochaImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'دورس پنبه با قواره افتاده و کشباف ظریف سرآستین؛ آیتم پایه کمد پاییزه با رنگ‌بندی خنثی.',
    fullDescription:
      'دورس ساده اورسایز یکی از ضروری‌ترین لباس‌ها برای ساختن استایل‌های چندلایه پاییزه و زمستانه است. این مدل نمایشی با رنگ موکا گرم به‌سادگی با شلوارهای جین، بگ کتان و کت‌های کرم هماهنگ می‌شود.',
    variants: [
      {
        id: 'dors-mocha-m',
        label: 'موکا گرم · سایز M / L',
        colorName: 'موکا گرم',
        colorHex: '#7d5f4b',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'M / L (قواره اورسایز)',
        price: 1290000,
        originalPrice: 1490000,
        stock: 11,
        image: dorsMochaImg,
      },
      {
        id: 'dors-mocha-xl',
        label: 'موکا گرم · سایز XL',
        colorName: 'موکا گرم',
        colorHex: '#7d5f4b',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'XL (قواره خیلی آزاد)',
        price: 1290000,
        stock: 6,
        image: dorsMochaImg,
      },
      {
        id: 'dors-beige-m',
        label: 'بژ لطیف · سایز M / L',
        colorName: 'بژ لطیف',
        colorHex: '#d4c3b0',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'M / L (قواره اورسایز)',
        price: 1290000,
        stock: 8,
        image: dorsMochaImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه نخ پنبه لطیف' },
      { label: 'قواره', value: 'اورسایز با سرشانه افتاده' },
      { label: 'قد کار (نمونه)', value: 'حدود ۶۸ سانتی‌متر' },
      { label: 'مناسب برای', value: 'استفاده روزمره، دانشگاه و استایل کژوال' },
    ],
    faqs: [
      {
        question: 'آیا تن‌خور این مدل جذب است؟',
        answer: 'خیر، این دورس با برش اورسایز و راحت طراحی شده و برای زیر آن می‌توان تیشرت یا یقه اسکی نازک پوشید.',
      },
    ],
  },
  {
    id: 'mahniya-autumn-cardigan',
    title: 'کاردیگان بافت ترک دکمه‌چوبی اسپرسو (نمونه)',
    englishModel: 'Espresso Button Knit Cardigan',
    brandName: 'Mahniya Collection',
    categoryId: 'knitwear',
    categoryLabel: 'بافت ترک و کاردیگان',
    image: autumnCardiganImg,
    gallery: [autumnCardiganImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ژاکت دکمه‌دار یقه هفت با بافت ضخیم راه‌راه و دکمه‌های چوبی طبیعی؛ انتخابی شیک برای لایه‌پوشی پاییزه.',
    fullDescription:
      'کاردیگان اسپرسو با جزئیات دکمه چوبی و برش راحت خود، حال‌وهوای گرم و نوستالژیک کافه‌گردی‌های پاییزی را به استایل شما اضافه می‌کند. به‌تنهایی یا روی شومیز سفید و تی‌شرت ساده کرم کاملاً متعادل و مدرن است.',
    variants: [
      {
        id: 'card-espresso-free',
        label: 'اسپرسو · فری‌سایز',
        colorName: 'اسپرسو',
        colorHex: '#5a4638',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۴)',
        price: 1650000,
        originalPrice: 1890000,
        stock: 8,
        image: autumnCardiganImg,
      },
      {
        id: 'card-taupe-free',
        label: 'نسکافه‌ای · فری‌سایز',
        colorName: 'نسکافه‌ای',
        colorHex: '#9d826b',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۴)',
        price: 1650000,
        stock: 5,
        image: autumnCardiganImg,
      },
    ],
    specs: [
      { label: 'نوع یقه', value: 'یقه هفت مناسب ست‌کردن با شومیز یا بافت نازک' },
      { label: 'جزئیات', value: '۴ عدد دکمه چوبی طرح طبیعی' },
      { label: 'جنس (نمونه)', value: 'نخ بافت زمستانه گرم و سبک' },
      { label: 'قد کار (نمونه)', value: 'حدود ۶۲ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'mahniya-cropped-trench',
    title: 'ترنچ کت کوتاه کرم بژ با دکمه‌های قهوه‌ای (نمونه)',
    englishModel: 'Cropped Minimal Trench Jacket',
    brandName: 'Mahniya Collection',
    categoryId: 'trench',
    categoryLabel: 'ترنچ کت',
    image: croppedTrenchSvg,
    gallery: [croppedTrenchSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'مدل کوتاه و ترند ترنچ کت با کمربند کمری و یقه انگلیسی پهن برای استایل‌های کژوال جوان‌پسند.',
    fullDescription:
      'ترنچ کت کوتاه انتخابی ایده‌آل برای هماهنگ‌کردن با شلوارهای بگ کمر بلند است. تصویر این کالا یک طرح گرافیکی نمایشی هماهنگ با هویت ماه نیا کالکشن است.',
    variants: [
      {
        id: 'ctrench-cream-sm',
        label: 'کرم بژ · سایز S / M',
        colorName: 'کرم بژ',
        colorHex: '#e3d5c5',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'S / M',
        price: 2390000,
        originalPrice: 2650000,
        stock: 5,
        image: croppedTrenchSvg,
      },
      {
        id: 'ctrench-cream-l',
        label: 'کرم بژ · سایز L',
        colorName: 'کرم بژ',
        colorHex: '#e3d5c5',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'L',
        price: 2390000,
        stock: 3,
        image: croppedTrenchSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان پاییزه سبک' },
      { label: 'مدل برش', value: 'کوتاه کمربنددار با سگک مینیمال' },
      { label: 'قد کار (نمونه)', value: 'حدود ۵۶ سانتی‌متر' },
      { label: 'وضعیت تصویر', value: 'تصویرسازی نمایشی در پیش‌نمایش' },
    ],
    faqs: [],
  },
  {
    id: 'mahniya-hoodie-taupe',
    title: 'هودی کژوال مینیمال جیب کانگورویی طوسی‌خاکی (نمونه)',
    englishModel: 'Minimal Taupe Hoodie',
    brandName: 'Mahniya Collection',
    categoryId: 'sweatshirts',
    categoryLabel: 'دورس و هودی',
    image: hoodieMinimalSvg,
    gallery: [hoodieMinimalSvg],
    hasVariants: false,
    bestSellerRank: 7,
    shortDescription:
      'هودی آزاد بدون چاپ با کلاه دو لایه و کشباف مقاوم سرآستین، مناسب استایل راحت روزمره.',
    fullDescription:
      'یک هودی ساده و بی‌طرح در طیف رنگی گرم خاکی که به‌سادگی زیر پافر یا ترنچ کت لایه‌پوشی می‌شود. این آیتم صرفاً به‌عنوان نمونه در پیش‌نمایش فروشگاه قرار دارد.',
    variants: [
      {
        id: 'hoodie-taupe-free',
        label: 'طوسی خاکی · فری‌سایز',
        colorName: 'طوسی خاکی',
        colorHex: '#b6a392',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'فری‌سایز (۳۶ تا ۴۴)',
        price: 1380000,
        originalPrice: 1580000,
        stock: 10,
        image: hoodieMinimalSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'دورس پنبه با کلاه دولایه' },
      { label: 'جزئیات', value: 'جیب کانگورویی و بند هم‌رنگ' },
      { label: 'قواره', value: 'اورسایز راحت' },
    ],
    faqs: [],
  },
  {
    id: 'mahniya-wide-pants',
    title: 'شلوار بگ پیلی‌دار کتان بژ گرم (نمونه)',
    englishModel: 'Tailored Wide-Leg Trousers',
    brandName: 'Mahniya Collection',
    categoryId: 'sets',
    categoryLabel: 'ست‌های پینترستی',
    image: widePantsSvg,
    gallery: [widePantsSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'شلوار دمپا گشاد کمر بلند با پیلی ظریف در جلو، مناسب ست‌کردن با بافت، دورس و ترنچ کت.',
    fullDescription:
      'شلوار بگ کمر بلند با ایستایی مرتب یکی از پایه‌های ثابت استایل مینیمال زنانه است. جزئیات سایزبندی و قیمت این صفحه نمایشی هستند.',
    variants: [
      {
        id: 'pants-beige-38',
        label: 'بژ گرم · سایز ۳۸',
        colorName: 'بژ گرم',
        colorHex: '#c9b7a2',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'سایز ۳۸',
        price: 1540000,
        stock: 7,
        image: widePantsSvg,
      },
      {
        id: 'pants-beige-40',
        label: 'بژ گرم · سایز ۴۰',
        colorName: 'بژ گرم',
        colorHex: '#c9b7a2',
        optionGroupLabel: 'انتخاب سایز (نمونه)',
        optionValue: 'سایز ۴۰',
        price: 1540000,
        stock: 5,
        image: widePantsSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان پاییزه خوش‌فرم' },
      { label: 'فرم کمر', value: 'کمر بلند همراه پل کمر' },
      { label: 'قد شلوار (نمونه)', value: 'حدود ۱۰۵ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'mahniya-scarf-beanie',
    title: 'ست شال ریشه‌دار و کلاه بافتنی زمستانه (نمونه)',
    englishModel: 'Cozy Scarf & Beanie Set',
    brandName: 'Mahniya Collection',
    categoryId: 'accessories',
    categoryLabel: 'شال و اکسسوری',
    image: scarfSetSvg,
    gallery: [scarfSetSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 9,
    shortDescription:
      'شال گرم طرح چهارخانه ظریف کرم به همراه کلاه بافتنی کشباف قهوه‌ای موکا.',
    fullDescription:
      'اکسسوری تکمیل‌کننده پالت رنگی پاییز و زمستان که هم استایل ترنچ کت و هم دورس‌های ساده را کامل‌تر و گرم‌تر نشان می‌دهد.',
    variants: [
      {
        id: 'scarf-set-std',
        label: 'ست کرم و موکا · فری‌سایز',
        colorName: 'کرم و موکا',
        colorHex: '#8b6248',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز زمستانه',
        price: 890000,
        originalPrice: 1050000,
        stock: 14,
        image: scarfSetSvg,
      },
    ],
    specs: [
      { label: 'اجزای بسته', value: '۱ عدد شال بافت ریشه‌دار + ۱ عدد کلاه منگوله‌دار' },
      { label: 'پالت رنگ', value: 'کرم شنی و قهوه‌ای موکا' },
      { label: 'فصل مناسب', value: 'پاییز و زمستان' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
