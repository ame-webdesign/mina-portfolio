import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Mina Amenomiya Portfolio",
  description: "Mina AmenomiyaへのWebサイト制作に関するお問い合わせページです。",
};

export default function ContactPage() {
  return (
    <main className="contact-page">
      <header className="site-header contact-header">
        <a className="brand" href="/" aria-label="MINA AMENOMIYA Portfolio トップ">
          <span className="brand-name">MINA AMENOMIYA</span>
          <span className="brand-subtitle">Portfolio</span>
        </a>
        <nav className="global-nav" aria-label="メインナビゲーション">
          <a href="/#works">WORKS</a>
          <a href="/about">ABOUT</a>
          <a className="is-current" href="/contact" aria-current="page">CONTACT</a>
        </nav>
      </header>

      <div className="contact-content">
        <section className="contact-main" aria-labelledby="contact-title">
          <h1 id="contact-title">CONTACT</h1>
          <p className="contact-intro">「ちょっと聞いてみたい」から「お仕事のご相談」まで、お気軽にメッセージをお寄せください。</p>

          <form className="contact-form" name="contact" method="POST" data-netlify="true" data-netlify-honeypot="bot-field">
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="subject" value="Mina Amenomiya Portfolioからのお問い合わせ" />
            <p className="form-honeypot" aria-hidden="true">
              <label>この欄は入力しないでください<input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
            </p>

            <div className="form-field">
              <label htmlFor="contact-name">NAME</label>
              <input id="contact-name" name="name" type="text" placeholder="お名前" autoComplete="name" required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">MAIL ADDRESS</label>
              <input id="contact-email" name="email" type="email" placeholder="メールアドレス" autoComplete="email" required />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">MESSAGE</label>
              <textarea id="contact-message" name="message" placeholder="お問い合わせ内容" required />
            </div>
            <button className="submit-button" type="submit">
              SEND MESSAGE <span aria-hidden="true">→</span>
            </button>
          </form>
        </section>

        <aside className="ame-guide" aria-labelledby="ame-guide-title">
          <p className="ame-guide-kicker">もっと詳しく知りたい方へ</p>
          <a id="ame-guide-title" className="ame-guide-link" href="https://ame-webdesign.com/" target="_blank" rel="noopener noreferrer">
            <span className="ame-guide-label">AME webデザインを見る</span> <span aria-hidden="true">→</span>
          </a>
          <p className="ame-guide-note">Webサイト制作のサービス内容や料金・制作事例などをご紹介しています。</p>
        </aside>
      </div>
    </main>
  );
}
