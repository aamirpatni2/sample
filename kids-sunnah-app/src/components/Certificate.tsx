import { useEffect, useRef, useState } from 'react';
import { DIARY } from '../data/diary';
import { weekSummary, type Progress } from '../progress';
import { useLang, LANGS } from '../i18n';
import { sticker } from './Diary';

const W = 1080, H = 1350; // 4:5, good for WhatsApp / Instagram

const FONTS = { ur: "'Noto Nastaliq Urdu'", en: "'Nunito'", ar: "'Noto Naskh Arabic'" };

function loadImg(src: string) {
  return new Promise<HTMLImageElement | null>((res) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = () => res(null);
    i.src = src;
  });
}

export function Certificate({ p, onBack }: { p: Progress; onBack: () => void }) {
  const { t, tr, lang } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const [url, setUrl] = useState('');
  const [msg, setMsg] = useState('');
  const w = weekSummary(p);
  const name = p.settings.childName.trim() || t('ourChild');

  useEffect(() => {
    let alive = true;
    (async () => {
      const c = ref.current;
      if (!c) return;
      const font = FONTS[lang];
      await document.fonts?.ready;
      const logo = await loadImg('brand/logo.svg');
      if (!alive) return;
      const x = c.getContext('2d')!;
      const rtl = LANGS.find((l) => l.id === lang)!.dir === 'rtl';
      (x as CanvasRenderingContext2D & { direction: string }).direction = rtl ? 'rtl' : 'ltr';
      x.textAlign = 'center';
      x.textBaseline = 'middle';

      // background + frame
      const g = x.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, '#fffdf3'); g.addColorStop(1, '#e8f8ef');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.strokeStyle = '#0f7a4f'; x.lineWidth = 18; x.strokeRect(36, 36, W - 72, H - 72);
      x.strokeStyle = '#ffcf33'; x.lineWidth = 6; x.strokeRect(66, 66, W - 132, H - 132);
      // corner stars
      x.font = '54px serif';
      for (const [cx, cy] of [[110, 110], [W - 110, 110], [110, H - 110], [W - 110, H - 110]]) x.fillText('⭐', cx, cy);

      if (logo) x.drawImage(logo, W / 2 - 80, 110, 160, 160);
      const fz = (n: number) => `${lang === 'ur' ? Math.round(n * 0.9) : n}px ${font}, serif`;
      x.fillStyle = '#0a5a3a';
      x.font = `bold ${fz(64)}`; x.fillText(t('certHead'), W / 2, 330);
      x.fillStyle = '#6b5a12';
      x.font = fz(34); x.fillText(`${t('brandName')} · ${t('tagline')}`, W / 2, 405);

      // name
      x.fillStyle = '#1d2b36';
      x.font = `bold ${fz(84)}`; x.fillText(name, W / 2, 530);

      // main line (wrapped)
      x.font = fz(44); x.fillStyle = '#0f7a4f';
      wrap(x, t('certLine', { name, n: w.total }), W / 2, 625, W - 220, lang === 'ur' ? 86 : 62);

      // 7-day stickers
      const step = (W - 260) / 6;
      const locale = lang === 'ar' ? 'ar-u-nu-latn' : lang === 'ur' ? 'ur-PK-u-nu-latn' : 'en-GB';
      w.days.forEach((k, i) => {
        const cx = rtl ? W - 130 - i * step : 130 + i * step;
        x.fillStyle = w.counts[i] ? '#fff4c7' : '#ffffff';
        x.beginPath(); x.arc(cx, 790, 54, 0, Math.PI * 2); x.fill();
        x.strokeStyle = '#ffcf33'; x.lineWidth = 4; x.stroke();
        x.font = '48px serif'; x.fillText(sticker(w.counts[i]) || '·', cx, 788);
        const [yy, mm, dd] = k.split('-').map(Number);
        x.fillStyle = '#5d7a6b'; x.font = `26px ${font}, sans-serif`;
        x.fillText(new Date(yy, mm - 1, dd).toLocaleDateString(locale, { weekday: 'short' }), cx, 872);
      });
      x.fillStyle = '#1d2b36'; x.font = `bold ${fz(38)}`;
      x.fillText(t('certDays', { d: w.activeDays }), W / 2, 935);

      // top sunnahs
      if (w.top.length) {
        x.font = fz(32); x.fillStyle = '#6b5a12';
        const tops = w.top.slice(0, lang === 'ur' ? 2 : 3).map((id) => DIARY.find((d) => d.id === id)!).map((d) => `${d.icon} ${tr(d.label)}`);
        x.fillText(t('certTop'), W / 2, 1000);
        x.fillStyle = '#1d2b36';
        tops.forEach((s, i) => x.fillText(s, W / 2, 1050 + i * (lang === 'ur' ? 54 : 44)));
      }

      // dua + date
      x.fillStyle = '#0a5a3a'; x.font = fz(28);
      wrap(x, t('certDua'), W / 2, H - 160, W - 260, lang === 'ur' ? 50 : 38);

      setUrl(c.toDataURL('image/png'));
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, name, w.total, w.activeDays, w.top.join(), w.counts.join()]);

  async function share() {
    setMsg('');
    const c = ref.current!;
    const blob: Blob | null = await new Promise((r) => c.toBlob(r, 'image/png'));
    if (!blob) return;
    const file = new File([blob], 'sunnat-saathi-certificate.png', { type: 'image/png' });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: t('certHead') });
        return;
      }
    } catch { /* cancelled or blocked: fall through to download */ }
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = file.name;
      a.click();
      setMsg(t('saved'));
    } catch {
      setMsg(t('shareFallback'));
    }
  }

  return (
    <main className="certificate">
      <h2>{t('certBtn')}</h2>
      {!w.total && <p className="hint">{t('certEmpty')}</p>}
      <canvas ref={ref} width={W} height={H} style={{ display: 'none' }} />
      {url && <img className="cert-img pop" src={url} alt={t('certHead')} />}
      <div className="row-btns">
        <button className="btn" onClick={onBack}>{t('back')}</button>
        <button className="btn big go" disabled={!url} onClick={share}>{t('share')}</button>
      </div>
      <p className="hint">{msg || t('shareFallback')}</p>
    </main>
  );
}

// Word-wrap for canvas (works for RTL too, since it measures whole words).
function wrap(x: CanvasRenderingContext2D, text: string, cx: number, y: number, max: number, lh: number) {
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (x.measureText(test).width > max && cur) { lines.push(cur); cur = w; } else cur = test;
  }
  if (cur) lines.push(cur);
  lines.forEach((l, i) => x.fillText(l, cx, y + i * lh));
}
