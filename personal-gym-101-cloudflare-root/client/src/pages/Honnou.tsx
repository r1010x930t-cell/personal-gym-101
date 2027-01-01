import { useEffect } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Car,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  Sprout,
} from "lucide-react";
import { lineUrl, phone, stores } from "@/lib/siteData";

const store = stores.find(s => s.id === "honnou")!;

// 写真を差し替えるときは、public/images に画像を入れて、ここのパスを変えてください
const photos: {
  src: string;
  alt: string;
  caption: string;
  layout: "wide" | "tall";
}[] = [
  {
    src: "/images/honnou-01.webp",
    alt: "本納店のトレーニングルーム。ラックとベンチ、ケーブルマシン、窓際にボールやマットが並ぶ",
    caption: "トレーニングルーム",
    layout: "wide",
  },
  {
    src: "/images/honnou-02.webp",
    alt: "本納店のケーブルマシン(CYBEX BRAVO)とダンベル",
    caption: "ケーブルマシン(CYBEX BRAVO)",
    layout: "tall",
  },
  {
    src: "/images/honnou-03.webp",
    alt: "本納店のハーフラックと調整式ベンチ、窓際のフォームローラー",
    caption: "ハーフラック・ベンチ",
    layout: "tall",
  },
];

export default function Honnou() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = "パーソナルジムON 本納店 | 本納駅から徒歩10分・茂原市";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <div id="top" className="site-shell store-page">
      <header className="site-header">
        <Link href="/" className="brand" aria-label="パーソナルジムON トップへ">
          <span className="brand-main">
            <Sprout strokeWidth={1.3} aria-hidden="true" />
            <span className="brand-name">
              <span className="brand-prefix">パーソナルジム</span>
              <span>ON</span>
            </span>
          </span>
          <span className="brand-sub">HONNOU STUDIO</span>
        </Link>
        <a
          className="pill-button header-cta"
          href={lineUrl}
          target="_blank"
          rel="noreferrer"
        >
          体験レッスンを予約
          <ArrowUpRight size={16} />
        </a>
      </header>
      <main>
        <section className="store-hero page-width">
          <Link href="/" className="store-back">
            <ArrowLeft size={15} />
            トップページへ
          </Link>
          <div className="section-label">
            <span>HONNOU STUDIO</span>
          </div>
          <h1>
            パーソナルジムON
            <br />
            <span>本納店</span>
          </h1>
          <p>
            本納駅から徒歩10分。
            <br />
            以前は病院だった建物を使った、ゆったりとしたジムです。
          </p>
        </section>

        <section className="store-section page-width">
          <div className="section-label">
            <span className="section-number">01</span>
            <span>INSIDE</span>
          </div>
          <h2>内装・設備</h2>
          <div className="photo-grid">
            {photos.map(photo => (
              <figure className={`photo-slot ${photo.layout}`} key={photo.src}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="store-section page-width">
          <div className="section-label">
            <span className="section-number">02</span>
            <span>ABOUT</span>
          </div>
          <h2>元病院のジムです</h2>
          <p className="store-text">
            本納店は、以前は病院だった建物を使っています。病院の併設・提携ではなく、運動のためのジムです。
            <br />
            人目を気にせず、自分のペースでからだと向き合える、落ち着いた空間をご用意しています。
          </p>
        </section>

        <section className="store-section page-width">
          <div className="section-label">
            <span className="section-number">03</span>
            <span>ACCESS</span>
          </div>
          <h2>アクセス・店舗情報</h2>
          <div className="store-facts">
            <div className="studio-info">
              <MapPin size={19} strokeWidth={1.4} />
              <div>
                <strong>
                  {store.zip} {store.address}
                </strong>
                <p>{store.access}</p>
              </div>
            </div>
            <div className="studio-info">
              <Car size={19} strokeWidth={1.4} />
              <div>
                <strong>{store.parking}</strong>
                {store.parkingNote && <p>{store.parkingNote}</p>}
              </div>
            </div>
            <div className="studio-info">
              <Clock3 size={19} strokeWidth={1.4} />
              <div>
                <strong>営業時間 8:00〜21:00</strong>
                <p>不定休・完全予約制</p>
              </div>
            </div>
            <div className="studio-info">
              <Phone size={19} strokeWidth={1.4} />
              <div>
                <strong>
                  <a href={`tel:${phone}`}>{phone}</a>
                </strong>
                <p>お電話でのお問い合わせ・ご予約</p>
              </div>
            </div>
            <div className="studio-info">
              <MessageCircle size={19} strokeWidth={1.4} />
              <div>
                <strong>
                  <a href={store.lineUrl} target="_blank" rel="noreferrer">
                    LINEで予約・お問い合わせ
                  </a>
                </strong>
                <p>{store.name}のご予約もこちらから</p>
              </div>
            </div>
            <div className="store-links">
              <a
                className="map-link"
                href={store.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Googleマップで見る
              </a>
            </div>
          </div>
        </section>

        <section className="closing-cta store-cta">
          <div className="page-width closing-content">
            <div>
              <span className="closing-eyebrow">PERSONAL GYM ON</span>
              <h2>まずは、体験レッスンから。</h2>
              <p>運動がはじめての方も、お気軽にご相談ください。</p>
            </div>
            <div className="closing-action">
              <a
                className="pill-button light-button"
                href={lineUrl}
                target="_blank"
                rel="noreferrer"
              >
                LINEで体験を予約
                <ArrowRight size={20} />
              </a>
              <Link href="/" className="store-back-light">
                トップページへ戻る
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} パーソナルジムON</span>
        </div>
      </footer>
    </div>
  );
}
