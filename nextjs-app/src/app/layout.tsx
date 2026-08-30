import type { Metadata } from 'next';
import './globals.css';
import { SeoSchema } from '../components/SeoSchema';

export const metadata: Metadata = {
  title: 'مطعم شاورمجي الأردن | Shawermaji Jordan - أصل الشاورما',
  description:
    'الموقع الرسمي لمطعم شاورمجي في إربد والأردن. أشهى وجبات الشاورما العربي، سندويشات الصاج والكعك، والسدور العائلية مع خدمة التوصيل المباشر عبر الواتساب.',
  keywords: [
    'شاورمجي',
    'مطعم شاورمجي',
    'شاورماجي إربد',
    'Shawarmaje',
    'Shawermaji Jordan',
    'شاورما إربد',
    'شاورما شارع الجامعة',
    'وجبة عربي',
    'سدر شاورما',
    'توصيل شاورما إربد'
  ],
  openGraph: {
    title: 'مطعم شاورمجي | أصل الشاورما والجودة العالية',
    description: 'شاورما دجاج ولحم بلدي بخبز الصاج المحمص والمثومة الأصلية. اطلب الآن مباشرة.',
    url: 'https://shawarmaje.jo',
    siteName: 'Shawermaji Jordan',
    locale: 'ar_JO',
    type: 'website',
  },
  icons: {
    icon: '/images/logo/shawarmaje-logo.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <SeoSchema />
      </head>
      <body className="antialiased selection:bg-amber-200 selection:text-stone-900 min-h-screen flex flex-col justify-between">
        {children}
      </body>
    </html>
  );
}
