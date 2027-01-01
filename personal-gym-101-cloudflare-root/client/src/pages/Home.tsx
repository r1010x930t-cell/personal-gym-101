import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Check,
  Sprout,
  Leaf,
  Heart,
  Sun,
  Menu,
  Clock3,
  MessageCircle,
  CalendarDays,
  MapPin,
  Phone,
  Baby,
  Car,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { lineUrl, phone, stores } from "@/lib/siteData";

const images = {
  hero: "/images/hero-mascot.webp",
  studio: "/images/studio-hero.webp",
  studioRoom: "/images/studio-room.webp",
  training: "/images/training.webp",
  stretch: "/images/stretch-poles.webp",
  ordermade: "/images/ordermade.webp",
  bench: "/images/bench.webp",
  still: "/images/still-life.webp",
  care: "/images/care-space.webp",
  trainer: "/images/trainer.webp",
  trainer02: "/images/trainer-02.webp",
};
const nav = [
  ["コンセプト", "concept"],
  ["選ばれる理由", "features"],
  ["トレーナー", "trainer"],
  ["プログラム・料金", "plans"],
  ["よくあるご質問", "faq"],
  ["店舗・アクセス", "access"],
];
const faqs = [
  [
    "運動が苦手で、ジムも初めてですが大丈夫ですか？",
    "もちろんです。まずは今の体力や普段の過ごし方をお聞きし、無理のない動きから一緒に始めます。重い負荷を使うことよりも、気持ちよく身体を動かすことを大切にしています。",
  ],
  [
    "体験レッスンでは、どんなことをしますか？",
    "カウンセリング、簡単な動きのチェック、トレーニング体験、振り返りを行います。所要時間は約60分を想定しています。気になることや目指したい姿を、気軽にお話しください。",
  ],
  [
    "何を持っていけばいいですか？",
    "動きやすいウェアと室内用シューズをお持ちください。タオルとお水はスタジオでご用意する想定です。実際のレンタル内容は、店舗オープン時にご案内します。",
  ],
  [
    "食事制限は必要ですか？",
    "極端な制限ではなく、毎日の食事を大切にすることを基本としています。生活リズムや好みに合わせ、無理なく続けられる習慣を一緒に考えます。",
  ],
  [
    "どれくらいの頻度で通うのがおすすめですか？",
    "運動習慣をつけたい方には、まずは週1回のペースをご提案しています。お仕事や暮らしのリズムに合わせて調整できます。目標や体力によって適切な頻度は異なるため、体験時にご相談ください。",
  ],
];

function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#top"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="パーソナルジムON ホーム"
    >
      <span className="brand-main">
        <Sprout strokeWidth={1.3} aria-hidden="true" />
        <span className="brand-name">
          <span className="brand-prefix">パーソナルジム</span>
          <span>ON</span>
        </span>
      </span>
      <span className="brand-sub">PERSONAL TRAINING STUDIO</span>
    </a>
  );
}
function SectionLabel({
  children,
  number,
}: {
  children: React.ReactNode;
  number?: string;
}) {
  return (
    <div className="section-label">
      {number && <span className="section-number">{number}</span>}
      <span>{children}</span>
    </div>
  );
}
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState<"news" | "privacy" | null>(null);
  const openLine = () => {
    window.open(lineUrl, "_blank", "noopener,noreferrer");
    setMenuOpen(false);
  };
  const monthlyPlans = [
    {
      name: "スタート",
      jp: "週1回、無理なく習慣に",
      times: "週1回 / 60分×4",
      price: "30,800",
      unit: "/ 月",
      per: "1回あたり 7,700円",
      recommended: false,
      points: [
        "60分のパーソナルトレーニング×4回",
        "コンディショニング・ストレッチ",
        "毎回のカウンセリング",
      ],
    },
    {
      name: "ベーシック",
      jp: "週2回、着実に身体を変える",
      times: "週2回 / 60分×8",
      price: "59,400",
      unit: "/ 月",
      per: "1回あたり 7,425円",
      recommended: true,
      points: [
        "60分のパーソナルトレーニング×8回",
        "コンディショニング・ストレッチ",
        "運動習慣のアドバイス",
      ],
    },
    {
      name: "アクティブ",
      jp: "週3回、理想の身体へ積極的に",
      times: "週3回 / 60分×12",
      price: "85,800",
      unit: "/ 月",
      per: "1回あたり 7,150円",
      recommended: false,
      points: [
        "60分のパーソナルトレーニング×12回",
        "目的に合わせたメニュー設計",
        "運動習慣のアドバイス",
      ],
    },
  ];
  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main">
        本文へスキップ
      </a>
      <header className="site-header">
        <Logo />
        <nav className="desktop-nav" aria-label="メインナビゲーション">
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
          <Link href="/honnou">本納店</Link>
        </nav>
        <button className="pill-button header-cta" onClick={openLine}>
          体験レッスンを予約
          <ArrowUpRight size={16} />
        </button>
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <button className="mobile-menu" aria-label="メニューを開く">
              <Menu size={26} strokeWidth={1.4} />
            </button>
          </SheetTrigger>
          <SheetContent className="mobile-sheet">
            <SheetTitle>
              <span className="menu-title">パーソナルジムON</span>
            </SheetTitle>
            <nav aria-label="モバイルナビゲーション">
              {nav.map(([label, id]) => (
                <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                  {label}
                  <ArrowUpRight size={17} />
                </a>
              ))}
              <Link href="/honnou" onClick={() => setMenuOpen(false)}>
                本納店
                <ArrowUpRight size={17} />
              </Link>
            </nav>
            <button className="pill-button" onClick={openLine}>
              体験レッスンを予約
              <ArrowRight size={17} />
            </button>
          </SheetContent>
        </Sheet>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span />
              わたしに、やさしいパーソナルジム。
            </div>
            <h1 id="hero-title">
              こころと、からだに、
              <br />
              <span>心地よい変化。</span>
            </h1>
            <p className="hero-description">
              誰かと比べるのではなく、昨日の自分より少し心地よく。
              <br className="desktop-break" />
              あなたのペースに寄り添う、パーソナルトレーニング。
            </p>
            <button className="pill-button hero-cta" onClick={openLine}>
              <span>はじめての体験レッスン</span>
              <ArrowRight size={19} />
            </button>
            <span className="hero-note">
              運動がはじめての方も、お気軽に。
              <br />
              40〜60代の運動初心者さんが多く在籍しています。
            </span>
            <span className="hero-kids-note">
              <Baby size={15} strokeWidth={1.5} />
              お子さま連れOK
            </span>
            <a href="#concept" className="scroll-hint">
              <span>SCROLL TO DISCOVER</span>
              <span className="scroll-line" />
              <ArrowDown size={13} />
            </a>
          </div>
          <div className="hero-visual">
            <img
              src={images.hero}
              alt="ストレッチをするごまつきベーグルのキャラクター"
              fetchPriority="high"
            />
          </div>
        </section>
        <div className="promise-strip">
          <div>
            <Sprout strokeWidth={1.3} />
            <span>
              一人ひとりに寄り添う
              <span className="promise-en">PERSONAL SUPPORT</span>
            </span>
          </div>
          <div>
            <Heart strokeWidth={1.3} />
            <span>
              無理なく、心地よく続く
              <span className="promise-en">YOUR OWN PACE</span>
            </span>
          </div>
          <div>
            <Sun strokeWidth={1.3} />
            <span>
              ほっとできる、あたたかな空間
              <span className="promise-en">NATURAL & COMFORTABLE</span>
            </span>
          </div>
        </div>
        <div className="news-strip page-width">
          <span className="news-label">NEWS</span>
          <time dateTime="2026-12-01">2026.12</time>
          <span className="news-category">OPENING</span>
          <button onClick={() => setNotice("news")}>
            <span>
              2026年12月1日、茂原店(八千代)がオープンしました。
            </span>
            <span className="news-more">
              詳しく見る
              <ArrowUpRight size={14} />
            </span>
          </button>
        </div>
        <section
          id="concept"
          className="concept-section page-width section-space"
        >
          <div className="concept-images">
            <div className="concept-main-photo">
              <img
                src={images.stretch}
                alt="ストレッチポールやフォームローラーを備えたケアスペース"
                className="stretch-poles-image"
                loading="lazy"
              />
            </div>
            <div className="concept-small-photo">
              <img
                src={images.bench}
                alt="トレーニング用の調整式ベンチとボール"
                loading="lazy"
              />
            </div>
            <span className="vertical-caption">MAKE TIME FOR YOURSELF.</span>
          </div>
          <div className="concept-copy">
            <SectionLabel number="01">OUR CONCEPT</SectionLabel>
            <h2>
              今の自分を変えたいから、
              <br />
              変わった自分に会える場所へ。
            </h2>
            <p>
              私たちが目指すのは、無理な食事制限や激しい運動で、
              <br />
              一時的に数字を変えることではありません。
            </p>
            <p>
              年齢を重ねても痛みや不調に悩まされず、
              <br />
              自分の足で軽やかに歩き続けられる、
              <br />
              「一生モノの身体の土台」を育てます。
            </p>
            <p>
              ほっと一息つける安心感と、会話や小さな変化を楽しめる時間を大切に。
              <br />
              厳しい指導や無理な引き止め、複雑なプランで迷わせることはありません。
            </p>
            <p>
              「また来たい」「自然と続けたくなる」——そんな場所を目指します。
              <br />
              自分の力でケアできる「自立」をゴールに、今のあなたに本当に必要なことだけを、
              <br />
              プロとして真っ直ぐ、丁寧にお伝えします。
            </p>
          </div>
        </section>
        <section id="features" className="features-section section-space">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <SectionLabel number="02">WHY ON</SectionLabel>
                <h2>続けたくなる、3つの理由。</h2>
              </div>
              <p>
                鍛える時間も、整える時間も。
                <br />
                あなたにとって、心地よい場所であるために。
              </p>
            </div>
            <div className="feature-grid">
              {[
                {
                  n: "01",
                  image: images.ordermade,
                  alt: "トレーニングに使うベルトやロープ、ゴムバンドなどの器具",
                  label: "JUST FOR YOU",
                  title: (
                    <>
                      あなたのための、
                      <br />
                      オーダーメイド。
                    </>
                  ),
                  text: "体力も、目標も、生活リズムも人それぞれ。丁寧な対話を重ね、今のあなたに合うメニューをご提案します。",
                },
                {
                  n: "02",
                  image: images.studioRoom,
                  alt: "ストレッチポールやマットを備えたジムのケアスペース",
                  label: "FEEL AT HOME",
                  title: (
                    <>
                      自然体でいられる、
                      <br />
                      やさしい空間。
                    </>
                  ),
                  text: "人目を気にせず、自分のためだけの時間を過ごせます。",
                },
                {
                  n: "03",
                  image: images.care,
                  alt: "ケアやリラクゼーションに使う施術ベッド",
                  label: "TRAIN & CARE",
                  title: (
                    <>
                      鍛えるだけじゃない、
                      <br />
                      ケアもできる場所。
                    </>
                  ),
                  text: "筋力トレーニングだけでなく、ストレッチやリラクゼーションも。頑張る日も、身体を整える日も、その日のあなたに合う過ごし方をご提案します。",
                },
              ].map(item => (
                <article className="feature" key={item.n}>
                  <div className="feature-photo">
                    <img src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <span className="feature-number">{item.n}</span>
                  <span className="feature-label">{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="trainer" className="trainer-section page-width section-space">
          <div className="trainer-heading">
            <SectionLabel number="03">MEET YOUR TRAINER</SectionLabel>
            <h2>
              からだと向き合う時間を、<br />あなたのそばで。
            </h2>
            <p>
              パーソナルジムONでは、一人ひとりの目標や暮らしに合わせて、
              <br className="desktop-break" />
              無理なく続けられるトレーニングをご提案します。
            </p>
          </div>
          <div className="trainer-grid">
            <article className="trainer-card">
              <div className="trainer-photo-wrap">
                <img
                  src={images.trainer}
                  alt="パーソナルジムONのトレーナー"
                  loading="lazy"
                />
                <span className="trainer-photo-label">TRAINER / 01</span>
              </div>
              <div className="trainer-copy">
                <div className="trainer-meta">
                  <span className="trainer-role">PERSONAL TRAINER</span>
                  <strong>宮間（みやま）</strong>
                  <span className="trainer-status">茂原市出身 / 運動科学・トレーニング理論</span>
                </div>
                <p className="trainer-note">
                  運動科学・トレーニング理論の専門教育を修了後、フリーのパーソナルトレーナーとして経験を積み、地元・茂原へ。学生時代は部活に所属していなかったからこそ、運動が苦手な方の気持ちに寄り添い、無理なく続く習慣づくりをサポートします。
                </p>
              </div>
            </article>
            <article className="trainer-card">
              <div className="trainer-photo-wrap">
                <img
                  src={images.trainer02}
                  alt="パーソナルジムONのトレーナー"
                  loading="lazy"
                />
                <span className="trainer-photo-label">TRAINER / 02</span>
              </div>
              <div className="trainer-copy">
                <div className="trainer-meta">
                  <span className="trainer-role">PERSONAL TRAINER</span>
                  <strong>橋本（はしもと）</strong>
                  <span className="trainer-status">スポーツ系専門学校卒 / ケア・リラクゼーション</span>
                </div>
                <p className="trainer-note">
                  スポーツ系の専門学校を卒業後、女性の身体の仕組みやケアについて学んできました。トレーニングだけでなく、ストレッチやリラクゼーションも行い、その日の心と身体のコンディションに寄り添った時間をつくります。
                </p>
              </div>
            </article>
          </div>
        </section>
        <section id="plans" className="plans-section page-width section-space">
          <div className="section-heading">
            <div>
              <SectionLabel number="04">PROGRAM & PRICE</SectionLabel>
              <h2>
                あなたの暮らしに、
                <br className="mobile-break" />
                合うペースで。
              </h2>
            </div>
            <p>
              トレーニングも、ストレッチも。
              <br />
              その日のあなたに合わせた60分を。
            </p>
          </div>
          <div className="plan-grid" id="price-panel">
            {monthlyPlans.map(item => (
              <article
                className={`plan-card ${item.recommended ? "recommended" : ""}`}
                key={item.name}
              >
                {item.recommended && (
                  <span className="recommended-badge">習慣づくりにおすすめ</span>
                )}
                <div className="plan-top">
                  <h3>{item.name}</h3>
                  <span>{item.times}</span>
                </div>
                <p className="plan-tagline">{item.jp}</p>
                <div className="price">
                  <span className="yen">¥</span>
                  {item.price}
                  <span className="price-unit">{item.unit}</span>
                </div>
                <span className="price-per">{item.per}</span>
                <ul>
                  {item.points.map(point => (
                    <li key={point}>
                      <Check size={14} strokeWidth={1.6} />
                      {point}
                    </li>
                  ))}
                </ul>
                <button
                  className={`plan-button ${item.recommended ? "filled" : ""}`}
                  onClick={openLine}
                >
                  このプランで相談する
                  <ArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>
          <p className="price-footnote">
            ※ 料金はすべて税込です。
          </p>
          <div className="trial-banner">
            <div className="trial-icon">
              <Leaf size={30} strokeWidth={1.1} />
            </div>
            <div>
              <span className="trial-label">FIRST TRIAL</span>
              <h3>まずは、心地よさを体験してみませんか。</h3>
              <p>カウンセリング ＋ トレーニング体験　約60分</p>
              <p className="trial-offer">体験当日にご入会いただくと、体験料3,000円は無料になります。</p>
            </div>
            <div className="trial-price">
              <span>初回体験</span>
              <strong>
                ¥3,000<small>（税込）</small>
              </strong>
            </div>
            <button
              className="round-arrow"
              aria-label="体験レッスンの案内を開く"
              onClick={openLine}
            >
              <ArrowUpRight size={24} />
            </button>
          </div>
          <div className="entry-fee">
            <div className="entry-fee-main">
              <span className="entry-fee-label">入会金</span>
              <strong>
                ¥20,000<small>（税込）</small>
              </strong>
              <span className="entry-fee-note">ご入会時に1回のみ</span>
            </div>
            <p className="entry-fee-campaign">
              <b>毎月先着2名さま限定</b>
              入会金20,000円が無料になります。
            </p>
          </div>
        </section>
        <section className="flow-section">
          <div className="page-width flow-layout">
            <div>
              <SectionLabel number="05">FIRST VISIT</SectionLabel>
              <h2>
                はじめの一歩は、
                <br />
                気軽な気持ちで。
              </h2>
              <p>
                特別な準備も、運動経験もいりません。
                <br />
                まずは、お話しするところから。
              </p>
            </div>
            <div className="flow-steps">
              {[
                {
                  title: "体験レッスンをご予約",
                  text: "ご希望の日時をお知らせください。あなたの都合に合わせて、体験の時間を調整します。",
                  icon: CalendarDays,
                },
                {
                  title: "お話を聞かせてください",
                  text: "運動のこと、暮らしのこと、なりたい自分のこと。ゆっくりお聞きします。",
                  icon: Heart,
                },
                {
                  title: "あなたに合う動きを体験",
                  text: "無理のないトレーニングを体験。終わったあとの、心地よさを感じてみてください。",
                  icon: Sprout,
                },
              ].map((step, i) => (
                <div className="flow-step" key={step.title}>
                  <span className="flow-number">0{i + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                  <step.icon strokeWidth={1.2} size={29} />
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="faq" className="faq-section page-width section-space">
          <div>
            <SectionLabel number="06">QUESTIONS & ANSWERS</SectionLabel>
            <h2>
              気になること、
              <br />
              お答えします。
            </h2>
            <p>小さな不安も、ひとつずつ。</p>
          </div>
          <Accordion type="single" collapsible className="faq-list">
            {faqs.map(([q, a], i) => (
              <AccordionItem value={`faq-${i}`} key={q}>
                <AccordionTrigger className="faq-question">
                  <span className="q-mark">Q.</span>
                  <span>{q}</span>
                </AccordionTrigger>
                <AccordionContent className="faq-answer">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
        <section id="access" className="access-section page-width">
          <div className="access-copy">
            <SectionLabel number="07">OUR STUDIOS</SectionLabel>
            <h2>
              日常のそばに、
              <br />
              自分に戻れる場所を。
            </h2>
            {stores.map(store => (
              <div className="store-block" key={store.id}>
                <h3 className="store-name">
                  {store.name}
                  <small>{store.area}</small>
                </h3>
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
                  </div>
                </div>
                {store.extra && (
                  <div className="studio-info">
                    <Baby size={19} strokeWidth={1.4} />
                    <div>
                      <strong>{store.extra}</strong>
                    </div>
                  </div>
                )}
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
                      <a
                        href={store.lineUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        LINEで予約・お問い合わせ
                      </a>
                    </strong>
                    <p>{store.name}のご予約もこちらから</p>
                  </div>
                </div>
                {store.photo && (
                  <figure className="store-photo">
                    <img
                      src={store.photo.src}
                      alt={store.photo.alt}
                      loading="lazy"
                    />
                    <figcaption>{store.photo.caption}</figcaption>
                  </figure>
                )}
                {store.parkingPhoto && (
                  <figure className="parking-photo">
                    <img
                      src={store.parkingPhoto.src}
                      alt={store.parkingPhoto.alt}
                      loading="lazy"
                    />
                    <figcaption>{store.parkingPhoto.caption}</figcaption>
                  </figure>
                )}
                <div className="store-links">
                  <a
                    className="map-link"
                    href={store.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Googleマップで見る
                  </a>
                  {store.detailPath && (
                    <Link className="map-link" href={store.detailPath}>
                      {store.name}の詳細を見る
                    </Link>
                  )}
                </div>
              </div>
            ))}
            <span className="access-note">
              ※ 写真はスタジオのコンセプトイメージです。
            </span>
          </div>
        </section>
        <section className="closing-cta">
          <div className="closing-leaf">
            <Sprout strokeWidth={0.65} aria-hidden="true" />
          </div>
          <div className="page-width closing-content">
            <div>
              <span className="closing-eyebrow">
                A NEW CHAPTER, A HEALTHIER YOU.
              </span>
              <h2>
                これからの自分に、
                <br />
                ちょっといいこと、はじめよう。
              </h2>
              <p>小さな一歩が、毎日を少しずつ変えていく。</p>
            </div>
            <div className="closing-action">
              <button
                className="pill-button light-button"
                onClick={openLine}
              >
                はじめての体験レッスン
                <ArrowUpRight size={20} />
              </button>
              <span>あなたにお会いできる日を、楽しみにしています。</span>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <div className="footer-top">
          <Logo footer />
          <p>こころと、からだに、心地よい変化。</p>
          <a
            href="#top"
            className="back-to-top"
            aria-label="ページの先頭に戻る"
          >
            <ArrowRight size={20} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} パーソナルジムON</span>
          <button onClick={() => setNotice("privacy")}>
            プライバシーについて
            <ArrowUpRight size={12} />
          </button>
        </div>
        <p className="site-demo-disclosure">
          ご予約・体験のお問い合わせは、LINEまたはお電話から承ります。
        </p>
      </footer>
      <a
        className="floating-line-cta"
        href={lineUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="LINEでお気軽にお問い合わせ"
      >
        <span>お気軽にお問い合わせ</span>
        <span className="floating-line-note">LINE</span>
        <ArrowUpRight size={17} />
      </a>
      <Dialog
        open={notice !== null}
        onOpenChange={open => {
          if (!open) setNotice(null);
        }}
      >
        <DialogContent className="info-dialog">
          <DialogHeader>
            <span className="modal-eyebrow">
              {notice === "news" ? "NEWS · 2026.12" : "PRIVACY"}
            </span>
            <DialogTitle className="modal-title">
              {notice === "news"
                ? "茂原店(八千代)がオープンしました。"
                : "プライバシーについて"}
            </DialogTitle>
            <DialogDescription>
              {notice === "news"
                ? "あなたの日常に、新しい心地よさを。"
                : "このサイトでの情報の取り扱い"}
            </DialogDescription>
          </DialogHeader>
          <div className="info-body">
            {notice === "news" ? (
              <>
                <p>
                  2026年12月1日、パーソナルジムON 茂原店(八千代)がオープンしました。自分のからだと向き合い、心地よく続けられる時間をご用意しています。
                </p>
                <p>
                  パーソナルジムONは、茂原店と本納店の2店舗です。ご予約・体験のお問い合わせは、LINEまたはお電話から承ります。
                </p>
              </>
            ) : (
              <>
                <p>
                  このサイトでは、お名前・電話番号・メールアドレスなどの個人情報を受け付けたり、保存したりしません。入力フォームもありません。
                </p>
                <p>
                  ご予約・お問い合わせは、LINEまたはお電話で承ります。LINEやGoogleマップへ移動したあとの情報の取り扱いは、各サービスの方針に従います。
                </p>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
