import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import { Icon, Icons, GoogleMark, AppleMark } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

function score(pw) {
  let s = 0;
  if (pw.length >= 8) s++; if (pw.length >= 12) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++; if (/[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(s, 4);
}

export default function Register() {
  const { t } = useT();
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '', birthday: '' });
  const [terms, setTerms] = useState(false);
  const [marketing, setMarketing] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const [showC, setShowC] = useState(false);
  const [error, setError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const strength = useMemo(() => score(form.password), [form.password]);

  useEffect(() => {
    if (submitted) { const id = setTimeout(() => navigate('/'), 2200); return () => clearTimeout(id); }
  }, [submitted, navigate]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (form.password.length < 8) return setError(t('register.passwordWeak'));
    if (form.password !== form.confirm) return setError(t('register.passwordsNoMatch'));
    setError(null); setSubmitted(true);
  };

  if (submitted) {
    return (
      <AuthShell title={t('register.welcomeTitle')} subtitle={t('register.welcomeSub')}>
        <div className="flex flex-col items-center py-6">
          <div className="grid h-20 w-20 place-content-center border border-gold-400 text-gold-300">
            <Icon d={Icons.check} className="h-10 w-10" strokeWidth={2} />
          </div>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell title={t('register.title')} subtitle={t('register.sub')} footer={<>{t('register.haveAccount')} <Link to="/login" className="text-gold-300 hover:underline">{t('register.signInLink')}</Link></>}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t('register.firstName')} icon={Icons.user} required value={form.firstName} onChange={set('firstName')} />
          <Field label={t('register.lastName')} required value={form.lastName} onChange={set('lastName')} />
        </div>
        <Field label={t('register.emailLabel')} icon={Icons.mail} type="email" required value={form.email} onChange={set('email')} placeholder="you@example.com" />
        <div>
          <label className="label">{t('register.phoneLabel')}</label>
          <div className="flex gap-2">
            <select className="input !w-28 !px-2"><option>+44</option><option>+1</option><option>+966</option><option>+971</option></select>
            <input required type="tel" value={form.phone} onChange={set('phone')} className="input flex-1" placeholder="7700 900 123" />
          </div>
        </div>
        <div>
          <Field label={t('register.passwordLabel')} icon={Icons.lock} type={showPw ? 'text' : 'password'} required value={form.password} onChange={set('password')} placeholder={t('login.passwordPlaceholder')}
            suffix={<button type="button" onClick={() => setShowPw(v => !v)} className="text-cream-500 hover:text-gold-300"><Icon d={showPw ? Icons.eyeOff : Icons.eye} className="h-4 w-4" /></button>} />
          {form.password && (
            <div className="mt-2">
              <div className="flex gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className={`h-1 flex-1 transition ${i < strength ? (strength <= 1 ? 'bg-red-500' : strength === 2 ? 'bg-amber-400' : 'bg-gold-400') : 'bg-coal-700'}`} />
                ))}
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-widest2 text-cream-500">{t('register.strength')}: <span className="text-gold-300">{[t('register.weak'), t('register.weak'), t('register.fair'), t('register.strong'), t('register.veryStrong')][strength]}</span></div>
            </div>
          )}
          <p className="mt-1.5 text-[10px] text-cream-500">{t('register.passwordHint')}</p>
        </div>
        <Field label={t('register.confirmPassword')} icon={Icons.lock} type={showC ? 'text' : 'password'} required value={form.confirm} onChange={set('confirm')}
          suffix={<button type="button" onClick={() => setShowC(v => !v)} className="text-cream-500 hover:text-gold-300"><Icon d={showC ? Icons.eyeOff : Icons.eye} className="h-4 w-4" /></button>} />
        <Field label={t('register.birthdayLabel')} icon={Icons.calendar} type="date" value={form.birthday} onChange={set('birthday')} />

        <div className="space-y-2">
          <label className="flex cursor-pointer items-start gap-2 text-sm text-cream-100/80">
            <input type="checkbox" required checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-0.5 h-4 w-4 accent-gold-400" />
            <span>{t('register.agreeTerms')} <Link to="/terms" className="text-gold-300 underline">{t('footer.terms')}</Link> {t('register.and')} <Link to="/privacy" className="text-gold-300 underline">{t('footer.privacy')}</Link>.</span>
          </label>
          <label className="flex cursor-pointer items-start gap-2 text-sm text-cream-100/80">
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-0.5 h-4 w-4 accent-gold-400" />
            <span>{t('register.marketingOptIn')}</span>
          </label>
        </div>

        {error && <div className="border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</div>}

        <button type="submit" disabled={!terms} className="btn-gold w-full !py-3 disabled:cursor-not-allowed disabled:opacity-50">{t('register.createAccount')}</button>
      </form>
      <div className="my-6 gold-divider text-[10px] uppercase tracking-widest2">{t('register.orSignUpWith')}</div>
      <div className="grid grid-cols-2 gap-2">
        <SocialButton onClick={() => navigate('/')}><GoogleMark /> {t('login.google')}</SocialButton>
        <SocialButton onClick={() => navigate('/')}><AppleMark /> {t('login.apple')}</SocialButton>
      </div>
    </AuthShell>
  );
}

function Field({ label, icon, suffix, ...rest }) {
  return (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        {icon && <Icon d={icon} className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cream-500" />}
        <input {...rest} className={`input ${icon ? 'ps-10' : ''} ${suffix ? 'pe-10' : ''}`} />
        {suffix && <div className="absolute end-3 top-1/2 -translate-y-1/2">{suffix}</div>}
      </div>
    </div>
  );
}

function SocialButton({ children, onClick }) {
  return (
    <button type="button" onClick={onClick} className="flex items-center justify-center gap-2 border border-coal-700 bg-coal-800 px-4 py-3 text-xs font-semibold uppercase tracking-widest2 text-cream-100 hover:border-gold-400/60 hover:text-gold-300">
      {children}
    </button>
  );
}
