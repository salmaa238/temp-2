import PolicyPage from './PolicyPage.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

const en = [
  { id: 'overview', heading: 'In plain language', body: ['We collect the minimum needed to take your order, confirm reservations, and keep your account secure. We do not sell your data. You can ask us to export or delete it at any time.'] },
  { id: 'what', heading: 'What we collect', body: [{ list: ['Account details: name, phone, email.', 'Order and reservation details, including delivery address and special instructions.', 'Payment metadata — full card numbers stay with our payment provider.', 'Device and usage data to keep the site working.'] }] },
  { id: 'sharing', heading: 'Who we share with', body: ['We share data with the smallest set of vendors needed — payment provider, SMS provider, delivery partners. Each is bound by contract.'] },
  { id: 'rights', heading: 'Your rights', body: ['You may have the right to access, correct, export, or delete your data. Email privacy@thedarktable.co.uk and we will respond within 30 days.'] },
];

const ar = [
  { id: 'overview', heading: 'بكلمات بسيطة', body: ['نجمع الحد الأدنى اللازم لاستلام طلبك، وتأكيد الحجوزات، والحفاظ على أمان حسابك. لا نبيع بياناتك. يمكنك طلب تصديرها أو حذفها في أي وقت.'] },
  { id: 'what', heading: 'ما نجمعه', body: [{ list: ['بيانات الحساب: الاسم، الهاتف، البريد.', 'بيانات الطلب والحجز، بما في ذلك عنوان التوصيل والتعليمات الخاصة.', 'بيانات الدفع الإضافية — أرقام البطاقات الكاملة تبقى لدى مزود الدفع.', 'بيانات الجهاز والاستخدام للحفاظ على عمل الموقع.'] }] },
  { id: 'sharing', heading: 'مع من نشاركها', body: ['نشارك البيانات مع أقل عدد من المزودين اللازمين — مزود الدفع، مزود الرسائل النصية، شركاء التوصيل. كل منهم ملزم تعاقدياً.'] },
  { id: 'rights', heading: 'حقوقك', body: ['قد يكون لديك الحق في الوصول إلى بياناتك، تصحيحها، تصديرها، أو حذفها. راسلنا على privacy@thedarktable.co.uk وسنرد خلال ٣٠ يوماً.'] },
];

export default function Privacy() {
  const { t, lang } = useT();
  return <PolicyPage title={t('privacy.title')} subtitle={t('privacy.subtitle')} updated={lang === 'ar' ? '١ مايو ٢٠٢٦' : 'May 1, 2026'} sections={lang === 'ar' ? ar : en}
    related={[{ to: '/terms', label: t('footer.terms') }, { to: '/refund', label: t('footer.refund') }]} />;
}
