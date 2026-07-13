import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function Logout() {
  const { t } = useT();
  const [stage, setStage] = useState('confirm');
  const navigate = useNavigate();
  useEffect(() => {
    if (stage === 'done') { const id = setTimeout(() => navigate('/'), 2500); return () => clearTimeout(id); }
  }, [stage, navigate]);

  return (
    <AuthShell title={stage === 'confirm' ? t('logout.title') : t('logout.done')} subtitle={stage === 'confirm' ? t('logout.sub') : t('logout.doneSub')}>
      {stage === 'confirm' ? (
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-outline-gold flex-1 !py-3">{t('logout.stay')}</Link>
          <button onClick={() => setStage('done')} className="btn-gold flex-1 !py-3">{t('logout.yes')}</button>
        </div>
      ) : (
        <div className="flex flex-col items-center py-6">
          <div className="grid h-16 w-16 place-content-center border border-gold-400 text-gold-300">
            <Icon d={Icons.check} className="h-6 w-6" strokeWidth={2} />
          </div>
        </div>
      )}
    </AuthShell>
  );
}
