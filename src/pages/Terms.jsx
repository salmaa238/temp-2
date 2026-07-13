import PolicyPage from './PolicyPage.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

const en = [
  { id: 'reservations', heading: 'Reservations', body: ['Tables are confirmed by SMS and email. We hold reservations for fifteen minutes past the reserved time. Parties of seven or more are taken by phone.', 'A card may be required to secure peak bookings; charged only on no-show, per the rates published at the time of booking.'] },
  { id: 'orders', heading: 'Orders', body: ['Prices include VAT. We may decline orders where we suspect fraud, abuse, or a clear pricing error.', 'Once accepted you will receive an order ID and a confirmation. Estimated times are best efforts, not guarantees.'] },
  { id: 'conduct', heading: 'Conduct', body: ['Our team reserves the right to refuse service to anyone behaving abusively. We mean this kindly: the room is small and the kitchen runs hot.'] },
  { id: 'liability', heading: 'Liability', body: ['To the maximum extent allowed by law, our total liability for any claim is limited to the amount paid for the order or reservation in question.'] },
  { id: 'changes', heading: 'Changes', body: ['We may update these terms from time to time. Material changes are flagged on this page with a new last-updated date.'] },
];

const ar = [
  { id: 'reservations', heading: 'الحجوزات', body: ['تُؤكَّد الطاولات بالرسائل النصية والبريد الإلكتروني. نحتفظ بالحجوزات لمدة ١٥ دقيقة بعد موعد الحجز. المجموعات من ٧ فأكثر بالاتصال الهاتفي.', 'قد نطلب بطاقة لتأمين الحجوزات في أوقات الذروة؛ تُحصَّل فقط في حال عدم الحضور وفق الأسعار المنشورة وقت الحجز.'] },
  { id: 'orders', heading: 'الطلبات', body: ['الأسعار شاملة الضريبة. قد نرفض الطلبات التي نشتبه فيها باحتيال أو إساءة أو خطأ تسعير واضح.', 'عند القبول ستتلقى رقم طلب وتأكيداً. الأوقات المقدّرة جهد ممكن وليست ضمانات.'] },
  { id: 'conduct', heading: 'السلوك', body: ['لفريقنا الحق في رفض الخدمة لأي شخص يتصرف بإساءة. نقولها بمحبة: الغرفة صغيرة والمطبخ مكثّف.'] },
  { id: 'liability', heading: 'المسؤولية', body: ['إلى أقصى ما يسمح به القانون، تقتصر مسؤوليتنا الإجمالية على المبلغ المدفوع للطلب أو الحجز المعني.'] },
  { id: 'changes', heading: 'التعديلات', body: ['قد نحدّث هذه الشروط من حين لآخر. التغييرات الجوهرية ستُعلَّم على هذه الصفحة بتاريخ «آخر تحديث» جديد.'] },
];

export default function Terms() {
  const { t, lang } = useT();
  return <PolicyPage title={t('terms.title')} subtitle={t('terms.subtitle')} updated={lang === 'ar' ? '١ مايو ٢٠٢٦' : 'May 1, 2026'} sections={lang === 'ar' ? ar : en}
    related={[{ to: '/privacy', label: t('footer.privacy') }, { to: '/refund', label: t('footer.refund') }]} />;
}
