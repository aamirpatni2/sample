import { LANGS, useLang } from '../i18n';
import { sfx } from '../sound';

export function LangPicker({ onPick }: { onPick?: () => void }) {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-picker" role="radiogroup">
      {LANGS.map((x) => (
        <button
          key={x.id}
          role="radio"
          aria-checked={lang === x.id}
          className={`lang-opt lang-font-${x.id} ${lang === x.id ? 'on' : ''}`}
          onClick={() => { sfx.tap(); setLang(x.id); onPick?.(); }}
        >
          {x.name}
        </button>
      ))}
    </div>
  );
}

export function LangModal({ onClose }: { onClose: () => void }) {
  const { t } = useLang();
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>🌐 {t('chooseLang')}</h3>
        <LangPicker onPick={onClose} />
      </div>
    </div>
  );
}
