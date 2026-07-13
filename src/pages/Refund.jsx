import PolicyPage from './PolicyPage.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

const en = [
  { id: 'principle', heading: 'Our principle', body: ['If something is wrong with your order, we want to make it right. Tell us within 24 hours and we will sort it.'] },
  { id: 'eligible', heading: 'When you can request a refund', body: [{ list: ['An item is missing.', 'An item is incorrect.', 'Quality is clearly below standard.', 'The order did not arrive within a reasonable window.'] }] },
  { id: 'process', heading: 'How to request', body: ['Open the order in your account and tap "Need help?" — or email support@thedarktable.co.uk with your order ID.', 'Decisions are usually made within one business day. Refunds typically appear within 5 – 10 business days.'] },
  { id: 'reservations', heading: 'Reservation deposits', body: ['Deposits for large parties are refunded in full when cancelled at least 24 hours in advance.'] },
];

const ar = [
  { id: 'principle', heading: 'مبدؤنا', body: ['إن كان هناك خطأ في طلبك، نريد تصحيحه. أخبرنا خلال ٢٤ ساعة وسنحلّه.'] },
  { id: 'eligible', heading: 'متى يمكنك طلب الاسترداد', body: [{ list: ['عنصر مفقود.', 'عنصر خاطئ.', 'الجودة دون المستوى بوضوح.', 'لم يصل الطلب ضمن نافذة معقولة.'] }] },
  { id: 'process', heading: 'كيف تطلب', body: ['افتح الطلب في حسابك واضغط «احصل على مساعدة» — أو راسل support@thedarktable.co.uk مع رقم الطلب.', 'تُتّخذ القرارات عادةً خلال يوم عمل واحد. تظهر المبالغ المستردة عادةً خلال ٥ – ١٠ أيام عمل.'] },
  { id: 'reservations', heading: 'عرابين الحجوزات', body: ['تُعاد عرابين المجموعات الكبيرة بالكامل عند الإلغاء قبل الموعد بـ ٢٤ ساعة على الأقل.'] },
];

export default function Refund() {
  const { t, lang } = useT();
  return <PolicyPage title={t('refund.title')} subtitle={t('refund.subtitle')} updated={lang === 'ar' ? '١ مايو ٢٠٢٦' : 'May 1, 2026'} sections={lang === 'ar' ? ar : en}
    related={[{ to: '/terms', label: t('footer.terms') }, { to: '/shipping', label: t('footer.shipping') }]} />;
}
