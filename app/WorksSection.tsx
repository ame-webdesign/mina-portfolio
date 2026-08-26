"use client";

import { useEffect, useRef } from "react";

const works = [
  { title: "京都大学・組織形成動力学分野研究室", image: "/work-kyoto.webp", href: "https://www.pharm.kyoto-u.ac.jp/kuranaga-lab/", side: "left" },
  { title: "The Annex（コワーキングスペース）", image: "/work-annex.webp", href: "https://info2516354.wixsite.com/example-1", side: "right" },
  { title: "みどりまち内科・生活習慣病クリニック", image: "/work-midori.webp", href: "https://midorimachi-clinic.dawn-rsrm.chatgpt.site/", side: "left" },
  { title: "Creative Partner Inc.", image: "/work-creative-partner.webp", href: "https://portfolio2.pirin3737.com/", side: "right" },
  { title: "Mina Amenomiya More Works", subtitle: "AME webデザイン →", image: "/work-ame-webdesign.webp", href: "https://ame-webdesign.com/", side: "left" },
] as const;

export function WorksSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll<HTMLElement>(".work-item");
    if (!items?.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8%" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="works-section" id="works" ref={sectionRef} aria-labelledby="works-title">
      <div className="works-heading">
        <h2 id="works-title">WORKS</h2>
        <span aria-hidden="true" />
      </div>

      <div className="works-list">
        {works.map((work) => (
          <article className={`work-item work-item--${work.side}`} key={work.title}>
            <a className="work-link" href={work.href} target="_blank" rel="noopener noreferrer" aria-label={`${work.title}のサイトを新しいタブで開く`}>
              <span className="work-image-wrap">
                <img src={work.image} alt={`${work.title} Webサイト`} loading="lazy" decoding="async" />
              </span>
              <h3>{work.title}</h3>
              {"subtitle" in work && <p className="work-more">{work.subtitle}</p>}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
