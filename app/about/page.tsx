import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Mina Amenomiya Portfolio",
  description: "Web Designer Mina Amenomiyaのプロフィールと、デザインで大切にしていることをご紹介します。",
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <header className="site-header about-header">
        <a className="brand" href="/" aria-label="MINA AMENOMIYA Portfolio トップ">
          <span className="brand-name">MINA AMENOMIYA</span>
          <span className="brand-subtitle">Portfolio</span>
        </a>
        <nav className="global-nav" aria-label="メインナビゲーション">
          <a href="/#works">WORKS</a>
          <a className="is-current" href="/about" aria-current="page">ABOUT</a>
          <a href="/contact">CONTACT</a>
        </nav>
      </header>

      <div className="about-content">
        <h1>ABOUT</h1>

        <section className="about-profile" aria-labelledby="profile-name">
          <figure className="about-photo">
            <img src="/mina-kibune.webp" alt="森の中に立つ雨宮美那" decoding="async" />
          </figure>

          <div className="about-copy">
            <h2 id="profile-name">MINA AMENOMIYA</h2>
            <div className="about-byline">
              <p>雨宮 美那</p>
              <p>Web Designer</p>
            </div>

            <div className="about-text">
              <p>Webデザインを中心に、<br />ホームページやバナー、チラシなどのデザインを制作しています。</p>
              <p>シンプルでわかりやすく、<br />見た人の心にしっかり届くデザインを大切にしています。</p>
              <p>1人1人の想いや魅力を丁寧にうかがいながら、<br />目的や課題に寄り添ったご提案を心がけています。<br />小さなお仕事でも、お気軽にご相談下さい。</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
