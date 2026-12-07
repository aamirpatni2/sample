const COLORS = ['#ffcf33', '#ff6b6b', '#4ecdc4', '#7b61ff', '#2ecc71', '#ff9f43'];
export function Confetti() {
  return (
    <div className="confetti" aria-hidden>
      {Array.from({ length: 40 }, (_, i) => (
        <i key={i} style={{
          left: `${(i * 37) % 100}%`,
          background: COLORS[i % COLORS.length],
          animationDelay: `${(i % 10) * 0.08}s`,
          animationDuration: `${1.6 + (i % 5) * 0.3}s`,
        }} />
      ))}
    </div>
  );
}
