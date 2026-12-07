import { useEffect, useRef, useState } from 'react';
import { useLang, LANGS } from '../i18n';

// "سندِ تکمیل و محبتِ سنتِ نبوی ﷺ" — the book's completion certificate (3D Deluxe edition p. 120),
// unlocked by the gold badge (all 23 sunnahs on 7 days).
const W = 1080, H = 1680;
const FONTS = { ur: "'Noto Nastaliq Urdu'", en: "'Nunito'", ar: "'Noto Naskh Arabic'" };
const DUA = 'بَارَكَ اللّٰهُ فِيْكَ، وَنَفَعَ بِكَ الْاِسْلَامَ وَالْمُسْلِمِيْنَ';

function loadImg(src: string) {
  return new Promise<HTMLImageElement | null>((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
}

function wrap(x: CanvasRenderingContext2D, text: string, cx: number, y: number, max: number, lh: number) {
  const words = text.split(' '); const lines: string[] = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > max && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur);
  lines.forEach((l, i) => x.fillText(l, cx, y + i * lh));
  return y + lines.length * lh;
}

export function Sanad({ name, onBack }: { name: string; onBack: () => void }) {
  const { t, lang } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);
  const [url, setUrl] = useState('');

  useEffect(() => {
    let alive = true;
    (async () => {
      const c = ref.current; if (!c) return;
      await document.fonts?.ready;
      const medal = await loadImg('art/3d/p120-057.webp');
      if (!alive) return;
      const x = c.getContext('2d')!;
      const font = FONTS[lang];
      const ur = lang === 'ur';
      (x as CanvasRenderingContext2D & { direction: string }).direction = LANGS.find((l) => l.id === lang)!.dir;
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = '#fdf8ee'; x.fillRect(0, 0, W, H);
      x.strokeStyle = '#155e75'; x.lineWidth = 22; x.strokeRect(30, 30, W - 60, H - 60);
      x.strokeStyle = '#d4a72c'; x.lineWidth = 5; x.strokeRect(64, 64, W - 128, H - 128);
      if (medal) { const mw = 380, mh = mw * medal.height / medal.width; x.drawImage(medal, W / 2 - mw / 2, 100, mw, mh); }
      const fz = (n: number) => `${ur ? Math.round(n * 0.9) : n}px ${font}, serif`;
      x.fillStyle = '#155e75'; x.font = fz(32); x.fillText(`${t('tagline')}`, W / 2, 380);
      x.fillStyle = '#1d2b36'; x.font = `bold ${fz(58)}`; const ty = wrap(x, t('sanadHead'), W / 2, 460, W - 200, ur ? 100 : 70);
      x.fillStyle = '#9a5a1f'; x.font = fz(28); x.fillText(t('sanadSub'), W / 2, Math.max(ty, ur ? 600 : 570));
      x.fillStyle = '#1d2b36'; x.font = fz(32); wrap(x, t('sanadGiven'), W / 2, 670, W - 220, ur ? 62 : 46);
      // name box
      x.fillStyle = '#ffffff'; x.strokeStyle = '#155e75'; x.lineWidth = 4;
      x.beginPath(); x.roundRect(170, 750, W - 340, 110, 20); x.fill(); x.stroke();
      x.fillStyle = '#0a5a3a'; x.font = `bold ${fz(64)}`; x.fillText(name, W / 2, 808);
      x.fillStyle = '#1d2b36'; x.font = fz(28);
      let y = wrap(x, t('sanadLine'), W / 2, 920, W - 200, ur ? 58 : 42);
      // dua box
      y += 20;
      x.fillStyle = '#eaf6fa'; x.strokeStyle = '#6fb3c8'; x.lineWidth = 3;
      x.beginPath(); x.roundRect(110, y, W - 220, ur ? 200 : 170, 20); x.fill(); x.stroke();
      x.fillStyle = '#155e75'; x.font = "bold 44px 'Amiri', serif"; x.fillText(`«${DUA}»`, W / 2, y + 55);
      x.font = fz(24); wrap(x, t('sanadDuaMeaning'), W / 2, y + 115, W - 280, ur ? 44 : 32);
      // seal + signatures
      const sy = Math.max(H - 210, y + (ur ? 200 : 170) + 120);
      x.fillStyle = '#155e75'; x.beginPath(); x.arc(W / 2, sy, 85, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#d4a72c'; x.lineWidth = 6; x.stroke();
      x.fillStyle = '#fff'; x.font = fz(20); x.fillText(t('sanadSeal'), W / 2, sy - 24);
      x.font = 'bold 40px system-ui'; x.fillText('23 / 23', W / 2, sy + 28);
      x.strokeStyle = '#555'; x.lineWidth = 2; x.fillStyle = '#333'; x.font = fz(24);
      for (const [cx, k] of [[230, 'signFather'], [W - 230, 'signMother']] as const) {
        x.beginPath(); x.moveTo(cx - 140, sy + 30); x.lineTo(cx + 140, sy + 30); x.stroke();
        x.fillText(t(k), cx, sy + 65);
      }
      setUrl(c.toDataURL('image/png'));
    })();
    return () => { alive = false; };
  }, [lang, name, t]);

  async function share() {
    const c = ref.current!;
    const blob: Blob | null = await new Promise((r) => c.toBlob(r, 'image/png'));
    if (!blob) return;
    const file = new File([blob], 'sanad.png', { type: 'image/png' });
    try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: t('sanadHead') }); return; } } catch { /* fall through */ }
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); } catch { /* blocked */ }
  }

  return (
    <main className="certificate">
      <h2>{t('sanadBtn')}</h2>
      <canvas ref={ref} width={W} height={H} style={{ display: 'none' }} />
      {url && <img className="cert-img pop" src={url} alt={t('sanadHead')} />}
      <div className="row-btns">
        <button className="btn" onClick={onBack}>{t('back')}</button>
        <button className="btn big go" disabled={!url} onClick={share}>{t('share')}</button>
      </div>
      <p className="hint">{t('shareFallback')}</p>
    </main>
  );
}
