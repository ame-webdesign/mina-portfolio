import { WorksSection } from "./WorksSection";
import { ScreenSlider } from "./ScreenSlider";

const portfolioLetters = Array.from("Portfolio");

export default function Home() {
  return (
    <>
    <main className="first-view">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="/" aria-label="MINA AMENOMIYA Portfolio トップ">
          <span className="brand-name">MINA AMENOMIYA</span><span className="brand-subtitle">Portfolio</span>
        </a>
        <nav className="global-nav" aria-label="メインナビゲーション">
          <a className="is-current" href="#works">WORKS</a><a href="/about">ABOUT</a><a href="/contact">CONTACT</a>
        </nav>
      </header>
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title"><span>MINA</span> <span>AMENOMIYA</span></h1>
          <p className="portfolio-word" aria-label="Portfolio">
            {portfolioLetters.map((letter, index) => <span key={`${letter}-${index}`} aria-hidden="true" style={{ "--letter-index": index } as React.CSSProperties}>{letter}</span>)}
          </p>
          <p className="hero-message">想いを大切に、伝わるWebサイトを。<br />丁寧に、心をこめてつくります。</p>
        </div>
        <div className="mockup-wrap" aria-label="制作事例 CAFE LUMIÈRE のWebサイト">
          <div className="laptop">
            <div className="laptop-screen"><div className="camera" aria-hidden="true" /><ScreenSlider /></div>
            <div className="laptop-base" aria-hidden="true"><span /></div>
          </div>
        </div>
      </section>
      <div className="bottom-wave" aria-hidden="true" />
    </main>
    <WorksSection />
    </>
  );
}
