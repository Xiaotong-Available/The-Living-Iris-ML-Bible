import BackToHome from './BackToHome';

export default function Hero({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <>
      <BackToHome />
      <header className="hero">
        <div className="page-shell">
          <div className="hero-title">{title}</div>
          {subtitle && <p className="hero-subtitle">{subtitle}</p>}
        </div>
      </header>
    </>
  );
}

