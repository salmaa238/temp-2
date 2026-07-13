import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import { Icon, Icons, GoogleMark, AppleMark } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function Login() {
  const { t } = useT();
  const navigate = useNavigate();
  const [method, setMethod] = useState('email');
  const [stage, setStage] = useState('form');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState(['', '', '', '']);
  const [resend, setResend] = useState(0);

  useEffect(() => {
    if (stage !== 'code') return;
    setResend(30);
    const id = setInterval(() => setResend((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [stage]);

  return (
    <AuthShell
      title={t('login.title')}
      subtitle={t('login.sub')}
      footer={<>{t('login.noAccount')} <Link to="/register" className="text-gold-300 hover:underline">{t('login.createOne')}</Link></>}
    >
      <div className="mb-6 inline-flex w-full border border-coal-700 p-1">
        <Tab active={method === 'email'} onClick={() => { setMethod('email'); setStage('form'); }}><Icon d={Icons.mail} className="h-3.5 w-3.5" /> {t('login.tabEmail')}</Tab>
        <Tab active={method === 'phone'} onClick={() => { setMethod('phone'); setStage('form'); }}><Icon d={Icons.phone} className="h-3.5 w-3.5" /> {t('login.tabPhone')}</Tab>
      </div>

      {method === 'email' && (
        <form onSubmit={(e) => { e.preventDefault(); navigate('/'); }} className="space-y-4">
          <Field label={t('login.emailLabel')} icon={Icons.mail} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('login.emailPlaceholder')} autoComplete="email" />
          <Field label={t('login.passwordLabel')} icon={Icons.lock} type={showPw ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t('login.passwordPlaceholder')} autoComplete="current-password"
            suffix={<button type="button" onClick={() => setShowPw(v => !v)} className="text-cream-500 hover:text-gold-300"><Icon d={showPw ? Icons.eyeOff : Icons.eye} className="h-4 w-4" /></button>} />
          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center gap-2 text-cream-100/80">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 accent-gold-400" />
              {t('login.rememberMe')}
            </label>
            <button type="button" className="text-gold-300 hover:underline text-xs">{t('login.forgotPassword')}</button>
          </div>
          <button type="submit" className="btn-gold w-full !py-3">{t('login.signIn')}</button>
        </form>
      )}

      {method === 'phone' && stage === 'form' && (
        <form onSubmit={(e) => { e.preventDefault(); setStage('code'); }} className="space-y-4">
          <div>
            <label className="label">{t('login.phoneLabel')}</label>
            <div className="flex gap-2">
              <select className="input !w-28 !px-2"><option>+44</option><option>+1</option><option>+966</option><option>+971</option></select>
              <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="input flex-1" placeholder="7700 900 123" />
            </div>
          </div>
          <button type="submit" className="btn-gold w-full !py-3">{t('login.sendCode')}</button>
          <p className="text-center text-xs text-cream-500">
            {t('login.agree')} <Link to="/terms" className="underline">{t('footer.terms')}</Link> {t('login.and')} <Link to="/privacy" className="underline">{t('footer.privacy')}</Link>.
          </p>
        </form>
      )}

      {method === 'phone' && stage === 'code' && (
        <form onSubmit={(e) => { e.preventDefault(); navigate('/'); }} className="space-y-4">
          <div className="text-sm text-cream-100/80">{t('login.sentTo')} <span className="text-gold-300 font-semibold">{phone}</span></div>
          <div className="flex justify-center gap-2" dir="ltr">
            {code.map((c, i) => (
              <input key={i} value={c} onChange={(e) => { const v = e.target.value.slice(-1); const next = [...code]; next[i] = v; setCode(next); }} maxLength={1} inputMode="numeric"
                className="h-14 w-12 border border-coal-700 bg-coal-800 text-center font-display text-2xl text-cream-100 focus:border-gold-400 focus:outline-none" />
            ))}
          </div>
          <button type="submit" className="btn-gold w-full !py-3">{t('login.verify')}</button>
          <div className="flex items-center justify-between text-xs">
            <button type="button" onClick={() => setStage('form')} className="text-cream-500 hover:text-gold-300">{t('login.useDifferent')}</button>
            <button type="button" disabled={resend > 0} onClick={() => setResend(30)} className="text-gold-300 hover:underline disabled:text-cream-500">
              {resend > 0 ? `${t('login.resendIn')} ${resend}s` : t('login.resend')}
            </button>
          </div>
        </form>
      )}

      {stage !== 'code' && (
        <>
          <div className="my-6 gold-divider text-[10px] uppercase tracking-widest2">{t('login.orContinueWith')}</div>
          <div className="grid grid-cols-2 gap-2">
            <SocialButton onClick={() => navigate('/')}><GoogleMark /> {t('login.google')}</SocialButton>
            <SocialButton onClick={() => navigate('/')}><AppleMark /> {t('login.apple')}</SocialButton>
          </div>
        </>
      )}
    </AuthShell>
  );
}

function Tab({ active, onClick, children }) {
  return (
    <button type="button" onClick={onClick}
      className={`flex flex-1 items-center justify-center gap-1.5 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-widest2 transition ${active ? 'bg-gold-400 text-coal-900' : 'text-cream-100 hover:text-gold-300'}`}>
      {children}
    </button>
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
