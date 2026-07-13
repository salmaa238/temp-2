import PolicyPage from './PolicyPage.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

const en = [
  { id: 'areas', heading: 'Delivery areas', body: ['We deliver within central London — postcodes EC, WC, W1, NW1, SE1, and selected E1.', 'Outside that radius? Pickup is always available.'] },
  { id: 'fees', heading: 'Fees', body: [{ list: ['Base delivery: £5.00.', 'Free over £80.', 'Friday/Saturday surcharge: +£2.50.', 'A small service fee may apply.'] }] },
  { id: 'times', heading: 'Expected times', body: ['Most orders arrive within 40 – 55 minutes. Friday and Saturday evenings can run longer — we will always show a live estimate at checkout.'] },
  { id: 'something-wrong', heading: 'If something goes wrong', body: ['A late delivery, a missing item, or food that did not survive the trip — please tell us within 24 hours.'] },
  { id: 'pickup', heading: 'Pickup', body: ['Pickup is free. We will text you when your order is ready — head to the door on Charterhouse Walk and skip the line.'] },
];

const ar = [
  { id: 'areas', heading: 'مناطق التوصيل', body: ['نوصل ضمن وسط لندن — الرموز البريدية EC, WC, W1, NW1, SE1، وأجزاء من E1.', 'خارج هذه الدائرة؟ الاستلام متاح دائماً.'] },
  { id: 'fees', heading: 'الرسوم', body: [{ list: ['التوصيل الأساسي: ٥٫٠٠ جنيه.', 'مجاناً للطلبات فوق ٨٠ جنيه.', 'رسم الجمعة/السبت: +٢٫٥٠ جنيه.', 'قد يُطبَّق رسم خدمة صغير.'] }] },
  { id: 'times', heading: 'الأوقات المتوقعة', body: ['تصل معظم الطلبات خلال ٤٠ – ٥٥ دقيقة. مساءات الجمعة والسبت قد تستغرق أطول — سنعرض دائماً تقديراً مباشراً عند الدفع.'] },
  { id: 'something-wrong', heading: 'إن حدث خطأ', body: ['تأخّر، عنصر ناقص، أو طعام لم يصمد — أخبرنا خلال ٢٤ ساعة.'] },
  { id: 'pickup', heading: 'الاستلام', body: ['الاستلام مجاني. سنرسل لك رسالة عند جاهزية الطلب — توجّه إلى الباب على شارع تشارترهاوس وتخطّى الطابور.'] },
];

export default function Shipping() {
  const { t, lang } = useT();
  return <PolicyPage title={t('shipping.title')} subtitle={t('shipping.subtitle')} updated={lang === 'ar' ? '١ مايو ٢٠٢٦' : 'May 1, 2026'} sections={lang === 'ar' ? ar : en}
    related={[{ to: '/refund', label: t('footer.refund') }, { to: '/terms', label: t('footer.terms') }]} />;
}
