/* global React */
const { useState: uS3, useEffect: uE3 } = React;
const { D: D3, scrollToId, useLazyBg } = window.JR_CORE;

// ---------- ABOUT ----------
function AboutPage({ lang, go }) {
  return (
    <div className="page-fade">
      <header className="page-head">
        <div className="container">
          <div className="breadcrumbs"><a {...go.link("home")}>{lang==="en"?"Home":"首頁"}</a><span>/</span>{lang==="en"?"About":"關於"}</div>
          <span className="eyebrow">{lang==="en"?"Meet Jean":"認識 Jean"}</span>
          {/* 以客為尊 is the established phrase; 視客戶為上賓 was grammatical but
              constructed. 始終 stays in ink so the brass accent lands on the idiom
              intact rather than splitting it. */}
          <h1 style={{ marginTop: 20 }}>{lang==="en" ? <>Treating clients <em>like royalty</em>.</> : <>始終 <em>以客為尊</em></>}</h1>
          <p className="lede">{lang==="en"?<>Realtor® Jean Riley · {D3.agent.license} · {D3.agent.brokerage} ({D3.agent.brokerageLicense}) · San Diego's Rising Star Real Estate Agent.</>:<>Realtor® Jean Riley 謝宜君 · {D3.agent.license} · {D3.agent.brokerage} ({D3.agent.brokerageLicense}) · 聖地牙哥新星地產經紀。</>}</p>
        </div>
      </header>
      <section className="section">
        <div className="container">
          <div className="bio-grid">
            <div className="bio-portrait" style={{backgroundImage:'url(assets/jean-portrait.jpg)', backgroundSize:'cover', backgroundPosition:'center top'}}></div>
            <div>
              {/* Jean's own bio (her Suggestion, 2026-12-17). The clause "that very few agents in
                  San Diego can match" after the CRS sentence was left out: unsourced comparative claim. */}
              <p className="lede" style={{ fontSize: 22, fontFamily: 'var(--font-display)', fontStyle:'italic', color:'var(--ink)' }}>
                {lang==="en"
                  ? "Some agents list homes. I launch them."
                  : "有些經紀人只是把房子上架，我讓房子隆重登場。"}
              </p>
              <p style={{ color:'var(--ink-dim)', marginTop: 28, lineHeight: 1.8 }}>
                {lang==="en"
                  ? "After a decade as a business consultant, I learned something that most people never put into words: the way you present an opportunity changes everything. That insight followed me into real estate, and it shapes every client conversation, every strategy session, and every listing I take on. I bring a consultative mindset to what is often the biggest financial decision of my clients' lives, asking the right questions, building a custom game plan, and making sure every move is intentional."
                  : "在擔任企業顧問十年之後，我學到一件很少人說得出口的事：一個機會怎麼被呈現，決定了一切。這個體悟一路跟著我走進房地產，也影響著我和每位客戶的對話、每一次策略討論，以及我接下的每一筆委託。買賣房子往往是客戶一生中最大的財務決定，我用顧問的方式來面對：問對問題、量身規劃行動方案，確保每一步都經過深思熟慮。"}
              </p>
              <p style={{ color:'var(--ink-dim)', marginTop: 20, lineHeight: 1.8 }}>
                {lang==="en"
                  ? "Closing over $200 million in sales taught me something no training course ever could: relationships outlast transactions. Every deal in that number represents a family, a dream, a next chapter, and that weight is something I carry into every single closing. What sets me apart is how I go to market. I create custom lifestyle videos and original music for my listings, because I believe your home deserves more than a slideshow. It deserves a story that reaches buyers wherever they are and makes them feel something before they ever walk through the door. Whether I am working with a first-time buyer, a move-up family, a luxury client, or a savvy investor, the energy and attention I bring never changes."
                  : "累積超過 2 億美元的成交金額，讓我學到任何訓練課程都教不了的一件事：人與人的關係，比交易本身走得更長遠。這個數字裡的每一筆交易，都代表一個家庭、一個夢想、一段新的人生篇章，我把這份重量帶進每一次成交。我和別人最不一樣的地方，是把房子推向市場的方式：我為委託銷售的房子拍攝客製化的生活風格影片、創作原創音樂，因為我相信您的房子值得的不只是一組幻燈片，而是一個故事，能觸及各地的買家，讓他們還沒踏進門就已經心動。不論是首購族、換屋家庭、豪宅客戶，還是精打細算的投資人，我投入的熱情與用心始終如一。"}
              </p>
              <p style={{ color:'var(--ink-dim)', marginTop: 20, lineHeight: 1.8 }}>
                {lang==="en"
                  ? "I hold a BA in Psychology from Mount Saint Mary's College and an MA in Industrial and Organizational Psychology from Alliant International University, credentials that give me a genuine edge in negotiation, communication, and understanding what motivates people. As a Certified Residential Specialist (CRS), I bring advanced expertise in digital marketing and complex negotiations. I also work fluently in Mandarin and Taiwanese, which allows me to serve a broader community with authenticity. I grew up in Taiwan and came to the United States at 18, and that journey gave me a deep appreciation for what it means to plant roots somewhere and call it home."
                  : "我擁有 Mount Saint Mary's College 心理學學士，以及 Alliant International University 工業與組織心理學碩士學位，這些背景讓我在談判、溝通，以及理解人們真正的動機上，有實實在在的優勢。身為認證住宅專家（CRS，Certified Residential Specialist），我在數位行銷與複雜談判上具備進階的專業能力。我也能流利使用國語和台語，更真誠地服務更多元的社群。我在台灣長大，18 歲來到美國，這段經歷讓我深深體會，在一個地方落地生根、把它當成家，是什麼樣的感受。"}
              </p>
              <p style={{ color:'var(--ink-dim)', marginTop: 20, lineHeight: 1.8 }}>
                {lang==="en"
                  ? "When I am not closing deals, I am in the garden, which is actually more connected to my work than it sounds. I have a real passion for curb appeal, and I use that hands-on knowledge to help my sellers make a stunning first impression. I share my San Diego home with my husband and a wonderfully chaotic crew of rescue animals, including a chihuahua, a sulcata tortoise, parrots, and chickens. Life is full, loud, and exactly the way I like it."
                  : "不忙著成交的時候，我多半在花園裡，這其實和我的工作比想像中更有關係。我非常重視房子的門面（curb appeal），也把親手打理花園的經驗，用來幫賣家打造令人驚豔的第一印象。我和先生住在聖地牙哥，家裡還有一群熱鬧到有點混亂的救援動物：一隻吉娃娃、一隻蘇卡達象龜、幾隻鸚鵡，還有雞。生活充實又熱鬧，正是我喜歡的樣子。"}
              </p>
              <div className="bio-credits">
                <div className="bio-credit"><div className="num" style={{fontSize:28, lineHeight:1.1}}>{lang==="en"?<>Rising<br/>Star</>:<>新星<br/>獎</>}</div><div className="lbl">{lang==="en"?"San Diego Award":"聖地牙哥獎項"}</div></div>
                <div className="bio-credit"><div className="num">3</div><div className="lbl">{lang==="en"?"Languages Spoken":"精通語言"}</div></div>
                <div className="bio-credit"><div className="num">SF + CRE</div><div className="lbl">{lang==="en"?"Specialty":"專長領域"}</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The name — what "-ify" means and why the brand is a verb */}
      <section className="section" style={{ background:'var(--bg-elev)' }}>
        <div className="container-tight brand-story">
          <img className="brand-story-mark" src="uploads/jeanify-logo-brass.webp" alt="Jeanify" width="300" height="133" loading="lazy" />
          <span className="eyebrow">{lang==="en"?"The Name":"品牌命名"}</span>
          <h2 style={{ marginTop: 16 }}>
            {lang==="en"
              ? <>Jeanify is a <em>verb</em>, not a noun.</>
              : <>Jeanify 是一個 <em>動詞</em></>}
          </h2>

          {lang==="en" ? (
            <>
              <p className="brand-story-lede">Every other name on a For Sale sign is a noun. Ours is something you do.</p>
              <p>
                The suffix <em>-ify</em> means to bring into a state — to make something so.
                <strong> Clarify</strong>, to make clear. <strong>Simplify</strong>, to make simple.
                It is the grammar of transformation, and it never describes a moment. It always
                describes a passage from one condition to another.
              </p>
              <p>
                That is the whole idea. A house does not become a home at the closing table. It becomes
                one across every conversation, every walkthrough and every negotiation that leads there.
                <strong> Jeanify</strong> is the name for that passage — the work of turning what you are
                looking for into where you actually live.
              </p>
              <p>
                Through Jean, a listing becomes a shortlist. A shortlist becomes an offer. An offer
                becomes keys in your hand. Not a transaction you have to survive, but a process someone
                walks you through — which is precisely why the name ends the way it does.
              </p>
            </>
          ) : (
            <>
              <p className="brand-story-lede">別人的招牌上是名詞，我們的是一件正在進行的事。</p>
              <p>
                英文後綴 <em>-ify</em> 意為「使之成為」——<strong>clarify</strong> 是使之清晰，
                <strong>simplify</strong> 是使之簡單。它描述的從來不是某個瞬間，
                而是從一種狀態通往另一種狀態的過程。
              </p>
              <p>
                這正是品牌的核心。房子不是在簽約桌上成為家的，而是在通往那一刻的每一次對話、
                每一次看屋、每一次議價之中，一點一點成為家的。<strong>Jeanify</strong>，
                就是這段路程的名字——把您所尋找的，變成您真正居住的地方。
              </p>
              <p>
                透過 Jean，一則房源成為候選，候選成為出價，出價成為您手中的鑰匙。
                不是一場必須熬過去的交易，而是一段有人全程陪伴引導的過程——
                這正是這個名字如此結尾的原因。
              </p>
            </>
          )}

          <div className="brand-story-rule"></div>
          <p className="brand-story-kicker">
            {lang==="en"
              ? <>house <span>→</span> shortlist <span>→</span> offer <span>→</span> <em>home</em></>
              : <>房源 <span>→</span> 候選 <span>→</span> 出價 <span>→</span> <em>家</em></>}
          </p>
        </div>
      </section>

      {/* Pull-quote / mission */}
      <section className="section-sm">
        <div className="container-tight" style={{textAlign:'center', padding:'48px 32px'}}>
          <span className="eyebrow no-rule">{lang==="en"?"Our Mission":"我們的使命"}</span>
          <p style={{fontFamily:'var(--font-display)', fontStyle:'italic', fontSize:'clamp(28px, 3.4vw, 44px)', lineHeight:1.35, color:'var(--ink)', margin:'24px auto 0', maxWidth:'24ch'}}>
            "{lang==="en"
              ? <>Our mission is for you to be so <em style={{color:'var(--brass)'}}>outrageously happy</em> with your buying or selling experience that you naturally and gladly recommend us to friendly people who would also love our service.</>
              : <>讓您對買賣體驗 <em style={{color:'var(--brass)'}}>滿意至極</em>，自然而然樂意將我們推薦給同樣會欣賞這份服務的友人。</>}"
          </p>
          <div style={{marginTop:32, fontFamily:'var(--font-display)', fontStyle:'italic', fontSize:24, color:'var(--brass)'}}>{lang==="en" ? "— Jean Riley" : "— Jean Riley 謝宜君"}</div>
        </div>
      </section>

      {/* Jeanify services */}
      <section className="section" style={{ background:'var(--bg-elev)' }}>
        <div className="container">
          <div style={{ marginBottom: 56 }}>
            <span className="eyebrow">{lang==="en"?"The Jeanify Practice":"Jeanify 業務"}</span>
            <h2 style={{ marginTop: 16 }}>{lang==="en"?"A full-service real estate group.":"全方位房地產服務團隊"}</h2>
            <p className="lede" style={{ marginTop: 20, maxWidth: '60ch' }}>{lang==="en"?"Beyond traditional sales — Jeanify offers a complete suite of services for owners, investors and aspiring agents.":"不只是買賣成交。Jeanify 為屋主、投資人，以及有志投入房仲業的夥伴，提供完整的服務。"}</p>
          </div>
          <div className="grid-4">
            {[
              { t: lang==="en"?"Real Estate Sales":"房產銷售", d: lang==="en"?"Single-family homes and commercial property — Jean's primary specialty.":"獨立住宅與商業不動產，Jean 的核心專長。" },
              { t: lang==="en"?"Business Sales":"企業出售", d: lang==="en"?"Confidential business brokerage with valuation and buyer vetting.":"企業出售全程保密，並提供估價與買方資格審核。" },
              { t: lang==="en"?"Property Management":"物業管理", d: lang==="en"?"Tenant placement, maintenance coordination and financial reporting.":"招募租客、維修協調與財務報表。" },
              { t: lang==="en"?"Investment Advisory":"投資諮詢", d: lang==="en"?"Portfolio strategy, 1031 exchange execution and replacement diligence.":"投資組合規劃、1031 交換執行與替代房產查核。" },
            ].map((s, i) => (
              <div key={i} style={{padding:32, border:'1px solid var(--line)', background:'var(--bg-deep)'}}>
                <div style={{fontFamily:'var(--font-display)', fontStyle:'italic', fontSize:32, color:'var(--brass)', marginBottom:8}}>{String(i+1).padStart(2,'0')}</div>
                <h4 style={{marginBottom:12}}>{s.t}</h4>
                <p style={{color:'var(--ink-dim)', fontSize:14, lineHeight:1.7}}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section" style={{ background:'var(--bg-elev)' }}>
        <div className="container">
          <div className="sect-head">
            <div className="sect-head-title">
              <span className="eyebrow">{lang==="en"?"How We Work":"合作方式"}</span>
              <h2 style={{ marginTop: 16 }}>{lang==="en"?"Four phases, one steady hand.":"四個階段，全程穩健"}</h2>
            </div>
          </div>
          <div className="process">
            {D3.process.map(p => (
              <div key={p.n} className="process-step">
                <div className="dot">{p.n}</div>
                <h4>{zh(lang, p.tZh, p.t)}</h4>
                <p>{zh(lang, p.dZh, p.d)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All testimonials */}
      <section className="section">
        <div className="container">
          <div className="sect-head">
            <div className="sect-head-title">
              <span className="eyebrow">{lang==="en"?"Client Voices":"客戶心聲"}</span>
              <h2 style={{ marginTop: 16 }}>{lang==="en"?"Client Testimonials — In their words":"客戶推薦 —— 他們怎麼說"}</h2>
            </div>
          </div>
          <div className="test-grid">
            {D3.testimonials.map((tt, i) => (
              <div key={i} className="test-card">
                <div className="test-stars">★ ★ ★ ★ ★</div>
                <div className="test-quote">"{lang === "zh" && tt.quoteZh ? tt.quoteZh : tt.quote}"</div>
                <div className="test-author">
                  <div className="test-avatar">{tt.initials}</div>
                  <div>
                    <div className="test-name">{zh(lang, tt.nameZh, tt.name)}</div>
                    <div className="test-meta">{zh(lang, tt.areaZh, tt.area)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageFAQ id="about" lang={lang} bg />
    </div>
  );
}

const ARTICLES = window.JR_ARTICLES || [];

// Chinese article bodies (articles-content-zh.js) are only read by ArticleDetail in
// 中文, so they are fetched on demand rather than with every page load: that file was
// 21 KB (gzipped) on the home page's critical path for nothing. Resolves to {} on
// failure, which degrades to the English body.
let zhBodiesPromise = null;
function loadZhBodies() {
  if (window.JR_ARTICLES_ZH) return Promise.resolve(window.JR_ARTICLES_ZH);
  if (!zhBodiesPromise) {
    zhBodiesPromise = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = "articles-content-zh.js";   // relative to <base>, so it works under /v2 too
      s.onload = () => resolve(window.JR_ARTICLES_ZH || {});
      s.onerror = () => { zhBodiesPromise = null; resolve({}); };
      document.head.appendChild(s);
    });
  }
  return zhBodiesPromise;
}
function useZhBodies(lang) {
  const [bodies, setBodies] = uS3(() => window.JR_ARTICLES_ZH || null);
  uE3(() => {
    if (lang !== "zh" || bodies) return;
    let live = true;
    loadZhBodies().then((b) => { if (live) setBodies(b); });
    return () => { live = false; };
  }, [lang, bodies]);
  return bodies || {};
}

// Prefer the Chinese field, fall back to English — a missing translation degrades
// to readable rather than blank.
const zh = (lang, cn, en) => (lang === "zh" && cn) ? cn : en;

const CAT_ZH = {
  "Buyer Guide": "買家指南",
  "Seller Guide": "賣家指南",
  "Investor": "投資人",
  "Market": "市場分析",
  "International": "海外買家",
};
const readZh = (lang, r) => lang === "zh" ? r.replace(/\s*min$/, " 分鐘") : r;
const bySlug = (s) => ARTICLES.find(a => a.slug === s);

// Long-form dates, rendered without a timezone shift (the ISO string is a plain date).
function articleDate(iso, lang) {
  const [y, m, d] = iso.split("-").map(Number);
  if (lang === "zh") return `${y} 年 ${m} 月 ${d} 日`;
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

// One article card — used on the index and in the "related" strip.
function ArticleCard({ a, go, lang }) {
  // Cards show the WebP sibling of the article image (800px wide, a tenth of the
  // JPEG's weight). The JPEG stays the og:image / schema image for social cards.
  const [imgRef, imgBg] = useLazyBg(a.image ? encodeURI(a.image.replace(/\.(jpe?g|png)$/i, ".webp")) : null);
  return (
    <a className="article-card" {...go.link("articles/" + a.slug)}>
      <div
        ref={imgRef}
        className={"article-img" + (a.image ? " has-image" : "")}
        style={a.image ? { backgroundImage: imgBg, backgroundSize: "cover", backgroundPosition: "center" } : null}
      ></div>
      <div className="article-meta">{zh(lang, CAT_ZH[a.category], a.category)} · {readZh(lang, a.read)}</div>
      <h3>{zh(lang, a.titleZh, a.title)}</h3>
      <p className="article-dek">{zh(lang, a.dekZh, a.dek)}</p>
      <span className="btn-text arrow-right article-more">{lang==="en"?"Read":"閱讀"}</span>
    </a>
  );
}

// Download card for the seasonal PDF market guides.
function MarketGuideCard({ g, lang }) {
  return (
    <div className="mg-card">
      <div className="mg-head">
        <span className="eyebrow no-rule">{lang==="en" ? g.audience : g.audienceZh}</span>
        <span className="mg-edition">{lang==="en" ? g.edition : g.editionZh}</span>
      </div>
      <h3>{lang==="en" ? g.title : g.titleZh}</h3>
      <p className="mg-desc">{lang==="en" ? g.desc : g.descZh}</p>
      <ul className="mg-contents">
        {(lang === "zh" && g.contentsZh ? g.contentsZh : g.contents).map((c, i) => <li key={i}>{c}</li>)}
      </ul>
      <a className="btn btn-primary arrow-right mg-btn" href={g.file} target="_blank" rel="noopener noreferrer">
        {lang==="en" ? "Download PDF" : "下載 PDF"}
      </a>
      <div className="mg-meta">{g.pages} {lang==="en"?"pages":"頁"} · PDF · {g.size}{lang==="zh" ? " · 內容為英文" : ""}</div>
    </div>
  );
}

// The first-time buyer PDF, featured on its own above the seasonal pair. Same card,
// full width, because its table of contents runs to thirteen entries.
function StarterGuideSection({ lang }) {
  const g = D3.starterGuide;
  if (!g) return null;
  return (
    <div className="container">
      <div className="sect-head">
        <div className="sect-head-title">
          <span className="eyebrow">{lang==="en"?"Start Here":"從這裡開始"}</span>
          <h2 style={{ marginTop: 16 }}>{lang==="en"?"Buying your first home?":"第一次買房？"}</h2>
          <p className="lede" style={{ marginTop: 20, maxWidth: '60ch' }}>
            {lang==="en"
              ? "Thirteen chapters on the part of the process nobody hands you a manual for. About a third of my buyer clients are buying their first home — this is what I wish all of them had read first. Free, no email required."
              : "十三個章節，講的是購屋流程裡從來沒有人給你說明書的那一段。我的買方客戶大約三分之一是第一次買房，這份指南是我希望他們都能先讀過的。免費下載，不必留下 Email。"}
          </p>
        </div>
      </div>
      <div className="grid-1">
        <MarketGuideCard g={g} lang={lang} />
      </div>
    </div>
  );
}

function MarketGuidesSection({ lang, only }) {
  const guides = only ? D3.marketGuides.filter(g => g.id === only) : D3.marketGuides;
  if (!guides.length) return null;
  return (
    <div className="container">
      <div className="sect-head">
        <div className="sect-head-title">
          <span className="eyebrow">{lang==="en"?"Seasonal Briefings":"季度簡報"}</span>
          <h2 style={{ marginTop: 16 }}>{lang==="en"?"Market guides, updated each season":"每季更新的市場指南"}</h2>
          {!only && (
            <p className="lede" style={{ marginTop: 20, maxWidth: '60ch' }}>
              {lang==="en"
                ? "Twenty-page briefings on where the market actually stands this quarter — rates, inventory, equity and pricing, with the charts behind each claim. Free, no email required."
                : "二十頁的季度市場簡報：利率、庫存、房屋淨值與定價，每項論點都附上圖表佐證。免費下載，不必留下 Email。"}
            </p>
          )}
        </div>
      </div>
      <div className={only ? "grid-1" : "grid-2"}>
        {guides.map(g => <MarketGuideCard key={g.id} g={g} lang={lang} />)}
      </div>
    </div>
  );
}

// ---------- ARTICLES INDEX ----------
function ArticlesPage({ lang, go }) {
  return (
    <div className="page-fade">
      <header className="page-head">
        <div className="container">
          <div className="breadcrumbs"><a {...go.link("home")}>{lang==="en"?"Home":"首頁"}</a><span>/</span>{lang==="en"?"Resources":"資源"}</div>
          <span className="eyebrow">{lang==="en"?"Resources":"資源中心"}</span>
          <h1 style={{ marginTop: 20 }}>{lang==="en" ? <>Written for the <em>committed</em>.</> : <>專業 <em>專欄</em></>}</h1>
          <p className="lede">{lang==="en"?"Working playbooks and field notes for buyers, sellers and 1031 investors — the same frameworks I use with private clients, made public.":"為買家、賣家與 1031 投資人整理的實務指南與市場札記，與我服務私人客戶時所用的是同一套方法。"}</p>
        </div>
      </header>

      {/* The three long-form guides stay featured at the top */}
      <section className="section">
        <div className="container">
          <div className="grid-3">
            {D3.guides.map(g => (
              <a key={g.num} className="guide-card" {...go.link("guides/" + (g.num === "01" ? "buyer" : g.num === "02" ? "seller" : "1031"))}>
                <div className="num" aria-hidden="true">{g.num}</div>
                <span className="eyebrow no-rule">{lang==="en"?"Guide":"指南"}</span>
                <h3>{zh(lang, g.titleZh, g.title)}</h3>
                <p className="desc">{zh(lang, g.descZh, g.desc)}</p>
                <span className="btn-text arrow-right" style={{ marginTop:'auto' }}>{zh(lang, g.ctaZh, g.cta)}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Downloadable PDFs — the evergreen first-time guide, then the seasonal pair.
          One elevated band so the page keeps alternating against the articles below. */}
      <section className="section" style={{ background:'var(--bg-elev)' }}>
        <StarterGuideSection lang={lang} />
        <div style={{ marginTop: 96 }}>
          <MarketGuidesSection lang={lang} />
        </div>
      </section>

      {/* Articles */}
      <section className="section">
        <div className="container">
          <div className="sect-head">
            <div className="sect-head-title">
              <span className="eyebrow">{lang==="en"?"Field Notes":"札記"}</span>
              <h2 style={{ marginTop: 16 }}>{lang==="en"?"Articles & briefings":"文章與簡報"}</h2>
            </div>
          </div>
          <div className="grid-3">
            {ARTICLES.map(a => <ArticleCard key={a.slug} a={a} go={go} lang={lang} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

// ---------- ARTICLE DETAIL ----------
// Mirrors tools/build-articles.mjs, which renders the same blocks to static HTML.
// If you add a block type, add it in both places.
function ArticleBlock({ b, z }) {
  // Anchor ids always come from the English heading, so article URLs stay ASCII
  // and keep working when the reader switches language.
  const d = z || b;
  switch (b.t) {
    case "h":
      return <h2 className="art-h" id={slugifyHeading(b.x)}>{d.x}</h2>;
    case "ul":
      return <ul className="art-list">{d.x.map((li, i) => <li key={i}>{li}</li>)}</ul>;
    case "ol":
      return <ol className="art-list art-list-num">{d.x.map((li, i) => <li key={i}>{li}</li>)}</ol>;
    case "callout":
      return <aside className="art-callout">{d.x}</aside>;
    case "table":
      return (
        <div className="art-table-wrap">
          <table className="art-table">
            <thead><tr>{d.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>{d.rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    default:
      return <p className="art-p">{d.x}</p>;
  }
}

function slugifyHeading(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function ArticleDetail({ slug, lang, go }) {
  const a = bySlug(slug);
  const ARTICLES_ZH = useZhBodies(lang);
  uE3(() => { window.scrollTo(0, 0); }, [slug]);

  if (!a) {
    return (
      <div className="page-fade">
        <header className="page-head">
          <div className="container">
            <div className="breadcrumbs"><a {...go.link("articles")}>{lang==="en"?"Resources":"資源"}</a></div>
            <h1 style={{ marginTop: 20 }}>{lang==="en"?"Article not found":"找不到這篇文章"}</h1>
            <p className="lede">{lang==="en"?"That article may have been renamed. Everything currently published is on the articles page.":"這篇文章可能已更名。目前所有已發表的內容，都在資源頁面上。"}</p>
            <div style={{ marginTop: 24 }}>
              <a className="btn btn-primary arrow-right" {...go.link("articles")}>{lang==="en"?"All articles":"所有文章"}</a>
            </div>
          </div>
        </header>
      </div>
    );
  }

  const zhBody = lang === "zh" ? ARTICLES_ZH[a.slug] : null;
  const headings = a.sections
    .map((s, i) => ({ s, i }))
    .filter(({ s }) => s.t === "h")
    .map(({ s, i }) => ({ id: slugifyHeading(s.x), label: (zhBody && zhBody.sections[i]) ? zhBody.sections[i].x : s.x }));
  const related = (a.related || []).map(bySlug).filter(Boolean);

  return (
    <div className="page-fade">
      <header className="page-head">
        <div className="container-tight">
          <div className="breadcrumbs">
            <a {...go.link("home")}>{lang==="en"?"Home":"首頁"}</a><span>/</span>
            <a {...go.link("articles")}>{lang==="en"?"Resources":"資源"}</a><span>/</span>{zh(lang, CAT_ZH[a.category], a.category)}
          </div>
          <span className="eyebrow">{zh(lang, CAT_ZH[a.category], a.category)}</span>
          <h1 style={{ marginTop: 20 }}>{zh(lang, a.titleZh, a.title)}</h1>
          <p className="lede">{zh(lang, a.dekZh, a.dek)}</p>
          <div className="art-byline">
            <span>{lang==="en"?"By":"作者"} <strong>Jean Riley</strong> · {D3.agent.license}</span>
            <span>{articleDate(a.date, lang)}{a.updated && a.updated !== a.date ? (lang==="en" ? " · Updated " : " · 更新於 ") + articleDate(a.updated, lang) : ""}</span>
            <span>{lang==="en" ? a.read + " read" : readZh(lang, a.read) + "閱讀"}</span>
          </div>
        </div>
      </header>

      <article className="section">
        <div className="container-tight">
          {/* Quick answer — the block an AI overview is most likely to lift */}
          <div className="art-answer">
            <span className="eyebrow no-rule">{lang==="en"?"The short answer":"重點摘要"}</span>
            <p>{zh(lang, a.answerZh, a.answer)}</p>
          </div>


          {headings.length > 2 && (
            <nav className="art-toc" aria-label={lang==="en"?"On this page":"本頁內容"}>
              <span className="eyebrow no-rule">{lang==="en"?"On this page":"本頁內容"}</span>
              <ol>
                {headings.map((h, i) => (
                  <li key={i}>
                    <a href={"#" + h.id}
                       onClick={(e) => scrollToId(e, h.id)}>{h.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="art-body">
            {a.sections.map((b, i) => <ArticleBlock key={i} b={b} z={zhBody ? zhBody.sections[i] : null} />)}
          </div>

          {a.credit && (
            <div className="article-credit" style={{ marginTop: 32 }}>
              {lang==="en"?"Photo by ":"照片："}<a href={a.credit.url + "?utm_source=jean_riley&utm_medium=referral"} target="_blank" rel="noopener noreferrer">{a.credit.name}</a>{" "}
              {lang==="en"?"on ":"，來源 "}<a href="https://unsplash.com/?utm_source=jean_riley&utm_medium=referral" target="_blank" rel="noopener noreferrer">Unsplash</a>
            </div>
          )}
        </div>
      </article>

      {a.faqs && a.faqs.length > 0 && (
        <section className="section" style={{ background:'var(--bg-elev)' }}>
          <div className="container">
            <div className="sect-head">
              <div className="sect-head-title">
                <span className="eyebrow">{lang==="en"?"FAQ":"常見問題"}</span>
                <h2 style={{ marginTop: 16 }}>{lang==="en"?"Frequently asked":"常見問題"}</h2>
              </div>
            </div>
            <FAQList items={zhBody ? zhBody.faqs : a.faqs} lang={lang} />
          </div>
        </section>
      )}

      {a.sources && a.sources.length > 0 && (
        <section className="section-sm">
          <div className="container-tight">
            <span className="eyebrow">{lang==="en"?"Sources":"資料來源"}</span>
            <ul className="art-sources">
              {a.sources.map((s, i) => (
                <li key={i}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></li>
              ))}
            </ul>
            <p className="art-disclaimer">
              {lang==="en"
                ? "Market figures are current as of the date shown and change frequently. Nothing here is tax or legal advice — for your specific situation, consult a CPA or attorney."
                : "文中市場數據截至標示日期，並會持續變動。本文不構成稅務或法律建議，請就個人情況諮詢會計師或律師。"}
            </p>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="sect-head">
              <div className="sect-head-title">
                <span className="eyebrow">{lang==="en"?"Keep reading":"延伸閱讀"}</span>
                <h2 style={{ marginTop: 16 }}>{lang==="en"?"Related articles":"相關文章"}</h2>
              </div>
            </div>
            <div className="grid-3">
              {related.map(r => <ArticleCard key={r.slug} a={r} go={go} lang={lang} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section-sm">
        <div className="container-tight" style={{ padding:'48px 32px', textAlign:'center', border:'1px solid var(--line)', background:'var(--bg-elev)' }}>
          <span className="eyebrow no-rule">{lang==="en"?"Next Step":"下一步"}</span>
          <h2 style={{ margin:'16px 0 24px' }}>{lang==="en"?"Questions about your own situation?":"想討論您的個人情況？"}</h2>
          <a className="btn btn-primary arrow-right" {...go.link("contact")}>{lang==="en"?"Schedule a Consultation":"預約諮詢"}</a>
        </div>
      </section>
    </div>
  );
}

// ---------- FAQ ----------
const FAQ_GROUPS = [
  { id: "working", en: "What is it like to work with Jean?", zh: "和 Jean 合作是什麼樣子？" },
  { id: "buying",  en: "What do buyers ask?", zh: "買房常見哪些問題？" },
  { id: "selling", en: "What do sellers ask?", zh: "賣房常見哪些問題？" },
  { id: "investing", en: "What do investors ask about 1031?", zh: "投資與 1031 常見哪些問題？" },
];

function FAQPage({ lang, go }) {
  return (
    <div className="page-fade">
      <header className="page-head">
        <div className="container">
          <div className="breadcrumbs"><a {...go.link("home")}>{lang==="en"?"Home":"首頁"}</a><span>/</span>{lang==="en"?"FAQ":"常見問題"}</div>
          <span className="eyebrow">{lang==="en"?"Frequently Asked":"常見問題"}</span>
          <h1 style={{ marginTop: 20 }}>{lang==="en" ? <>The questions I get <em>most</em>.</> : <>最常被 <em>問到</em> 的問題</>}</h1>
          <p className="lede">{lang==="en"?"Straight answers on commission, closing costs, down payments, insurance, Mello-Roos, Prop 19, 1031 exchanges and buying from overseas. If yours isn't here, call me — I'd rather answer it directly.":"關於佣金、過戶費用、頭期款、房屋保險、Mello-Roos、Prop 19、1031 交換與海外購屋的直接解答。若未涵蓋您的問題，歡迎直接來電。"}</p>
        </div>
      </header>

      {FAQ_GROUPS.map((grp, gi) => {
        const items = D3.faqs.filter(f => f.g === grp.id);
        if (!items.length) return null;
        return (
          <section key={grp.id} className="section" style={gi % 2 ? { background:'var(--bg-elev)' } : null}>
            <div className="container">
              <div className="sect-head">
                <div className="sect-head-title">
                  <span className="eyebrow">{String(gi + 1).padStart(2, "0")}</span>
                  <h2 style={{ marginTop: 16 }}>{lang==="en" ? grp.en : grp.zh}</h2>
                </div>
              </div>
              <FAQList items={items} lang={lang} />
            </div>
          </section>
        );
      })}

      <section className="section-sm">
        <div className="container-tight" style={{ padding:'48px 32px', textAlign:'center', border:'1px solid var(--line)', background:'var(--bg-elev)' }}>
          <span className="eyebrow no-rule">{lang==="en"?"Still unanswered":"仍有疑問"}</span>
          <h2 style={{ margin:'16px 0 24px' }}>{lang==="en"?"Ask me directly.":"歡迎直接詢問"}</h2>
          <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
            <a className="btn btn-primary arrow-right" {...go.link("contact")}>{lang==="en"?"Schedule a Consultation":"預約諮詢"}</a>
            <a className="btn btn-ghost" href={"tel:" + D3.agent.phone.replace(/[^0-9+]/g, "")}>{D3.agent.phone}</a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ---------- GUIDE DETAIL (buyer / seller / 1031) ----------
function GuideDetail({ kind, lang, go }) {
  const titles = {
    buyer: { en: "The Buyer's Guide", zh: "買家指南", sub: { en: "From pre-approval to keys in hand.", zh: "從預先批貸到拿到鑰匙" } },
    seller: { en: "The Seller's Guide", zh: "賣家指南", h1Zh: "聖地牙哥賣家指南", sub: { en: "Pricing, preparation, marketing and negotiation.", zh: "定價、準備、營銷與談判" } },
    "1031": { en: "1031 Exchange Primer", zh: "1031 交換入門", sub: { en: "Identification windows and replacement strategy.", zh: "識別期與替代房產策略" } },
  };
  const meta = titles[kind] || titles.buyer;
  // Chinese steps, keyed the same way. Falls back to English if a kind is missing.
  const stepsZh = {
    buyer: [
      ["貸款預審", "介紹貸款專員，做的是真正的資格評估而不只是比利率，並一起定出您的出價上限。"],
      ["了解需求", "您真正想要的，和您以為自己想要的，往往不同；這通常要兩三次對話才會清楚。"],
      ["搜尋物件", "精選的 MLS 條件通知、未公開物件的引介，以及週末的看屋路線安排。"],
      ["盡職查核", "學區資料、微氣候、管委會文件審閱與可比較成交分析。"],
      ["出價", "價格、條件，以及一套能贏但不會讓您買貴的但書架構。"],
      ["驗屋", "屋頂、地基、污水管線與環境檢測，配合聖地牙哥在地的專業廠商。"],
      ["鑑價", "與貸款方協調；萬一鑑價不足，也先想好因應方式。"],
      ["交割", "最後點交、履約保證交接，以及一個值得拍照留念的交屋時刻。"],
    ],
    seller: [
      ["估價", "一份書面 CMA：三種定價情境，並說明各自對應的銷售時程。"],
      ["整理準備", "修繕範圍、佈置計畫，以及哪些工項的錢真的收得回來。"],
      ["攝影", "雜誌等級的建築攝影、空拍、黃昏光線與 3D 環景。"],
      ["行銷", "MLS 上架、跨平台同步、同業預覽、紙本 DM 與數位廣告投放。"],
      ["帶看", "依社區特性安排開放參觀，另可預約私人看屋。"],
      ["談判", "審閱出價、擬定還價策略，以及但書解除的節奏掌控。"],
      ["履約保證", "驗屋回覆、鑑價處理，以及交割前的各項協調。"],
      ["交屋", "最後點交、鑰匙交付，以及交割後的後續追蹤。"],
    ],
    "1031": [
      ["售前規劃", "在原房產上市之前，就先確立投資方向與替代標的的範圍。"],
      ["合格中介", "務必在交割前完成委任。我有兩位長期配合的合格中介隨時可以接手。"],
      ["原房產出售", "流程與一般委託銷售相同，但履約保證的每一步都須嚴格安排，以維持交換資格。"],
      ["第 0 天", "款項匯入合格中介帳戶，45 天與 180 天的時鐘同時開始。"],
      ["書面指定", "三物件原則（或 200% 原則），須於第 45 天前完成書面指定。"],
      ["替代標的查核", "驗屋、貸款，必要時還包括持有架構的安排。"],
      ["替代標的交割", "須在 180 天內完成。同時說明 boot 的計算與申報方式。"],
      ["申報", "與您的會計師協調 Form 8824 的填報。"],
    ],
  }[kind];

  const stepsAll = {
    buyer: [
      ["Pre-approval", "Lender introductions, qualification beyond rate-shopping, and writing your buying envelope."],
      ["Discovery", "What you actually want vs. what you think you want — refined over 2-3 conversations."],
      ["Search", "Curated MLS feeds, off-market introductions, and weekend tour itineraries."],
      ["Diligence", "School data, micro-climate, HOA review, comp set."],
      ["Offer", "Pricing, terms, and the contingency architecture that wins without overpaying."],
      ["Inspection", "Roof, foundation, sewer, environmental — with vetted San Diego specialists."],
      ["Appraisal", "Lender coordination and gap strategy if it comes in low."],
      ["Close", "Walk-through, escrow handoff, and a key delivery worth photographing."],
    ],
    seller: [
      ["Valuation", "A written CMA — three pricing scenarios with timeline implications for each."],
      ["Preparation", "Touch-up scope, staging plan, and which improvements actually return their cost."],
      ["Photography", "Magazine-grade architectural photography, drone, twilight, and 3D walkthroughs."],
      ["Marketing", "MLS, syndication, broker preview, private mailers, and digital campaign."],
      ["Showings", "Open houses calibrated to your neighborhood, plus private appointments by request."],
      ["Negotiation", "Offer review, counter strategy, and contingency removal pacing."],
      ["Escrow", "Inspection responses, appraisal management, and pre-close coordination."],
      ["Hand-off", "Final walkthrough, key handover, and post-close follow-up."],
    ],
    "1031": [
      ["Pre-sale planning", "Identify investment thesis and replacement universe before listing the relinquished property."],
      ["Qualified intermediary", "Engage a QI before close. I work with two on standby."],
      ["Sale of relinquished", "Standard listing — but with strict escrow choreography to preserve exchange status."],
      ["Day 0", "Funds wired to QI. The 45/180-day clocks begin."],
      ["Identification", "Three-property rule (or 200% rule) — written identification by Day 45."],
      ["Replacement diligence", "Inspections, financing, partnership structure if applicable."],
      ["Replacement close", "Within 180 days. Boot calculations and reporting walk-through."],
      ["Filing", "Coordinate with your CPA on Form 8824."],
    ],
  };
  // Fall back the same way `meta` does. Without this an unrecognised kind —
  // #/guides/anything — throws on steps.map and blanks the whole app until reload.
  const steps = stepsAll[kind] || stepsAll.buyer;
  const GUIDE_RELATED = {
    seller: ["selling-carmel-valley-4s-ranch", "pre-listing-preparation", "reading-a-cma"],
    buyer: ["buying-a-house-in-san-diego", "mandarin-taiwanese-speaking-realtor-san-diego", "buying-in-la-jolla"],
    "1031": ["1031-exchange-realtor-san-diego", "1031-exchange-timing"],
  };
  const guideRelated = (GUIDE_RELATED[kind] || []).map(bySlug).filter(Boolean);

  return (
    <div className="page-fade">
      <header className="page-head">
        <div className="container">
          <div className="breadcrumbs"><a {...go.link("articles")}>{lang==="en"?"Resources":"資源"}</a><span>/</span>{lang==="en" ? meta.en : meta.zh}</div>
          <span className="eyebrow">{lang==="en"?"Guide":"指南"}</span>
          <h1 style={{ marginTop: 20 }}><em>{lang==="en" ? meta.en : (meta.h1Zh || meta.zh)}</em></h1>
          <p className="lede">{lang==="en" ? meta.sub.en : meta.sub.zh}</p>
        </div>
      </header>
      <section className="section">
        <div className="container-tight">
          <div style={{ display:'flex', flexDirection:'column', gap: 4 }}>
            {steps.map(([title, desc], i) => (
              <div key={i} style={{ display:'grid', gridTemplateColumns:'80px 1fr', gap: 32, padding:'32px 0', borderBottom:'1px solid var(--line)' }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize: 36, fontStyle:'italic', color:'var(--brass)' }}>{String(i+1).padStart(2, "0")}</div>
                <div>
                  <h3 style={{ fontSize: 28, marginBottom: 8 }}>{(lang === "zh" && stepsZh && stepsZh[i]) ? stepsZh[i][0] : title}</h3>
                  <p style={{ color:'var(--ink-dim)', lineHeight: 1.7 }}>{(lang === "zh" && stepsZh && stepsZh[i]) ? stepsZh[i][1] : desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 64, padding: 48, background:'var(--bg-elev)', border:'1px solid var(--line)', textAlign:'center' }}>
            <span className="eyebrow no-rule">{lang==="en"?"Next Step":"下一步"}</span>
            <h2 style={{ margin:'16px 0 24px' }}>{lang==="en"?"Ready when you are.":"隨時為您服務"}</h2>
            <a className="btn btn-primary arrow-right" {...go.link("contact")}>{lang==="en"?"Schedule a Consultation":"預約諮詢"}</a>
          </div>
        </div>
      </section>

      {/* Related articles for this guide (internal links to the matching articles). */}
      {guideRelated.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="sect-head">
              <div className="sect-head-title">
                <span className="eyebrow">{lang==="en"?"Keep reading":"延伸閱讀"}</span>
                <h2 style={{ marginTop: 16 }}>{lang==="en"?"Related articles":"相關文章"}</h2>
              </div>
            </div>
            <div className="grid-3">
              {guideRelated.map(r => <ArticleCard key={r.slug} a={r} go={go} lang={lang} />)}
            </div>
          </div>
        </section>
      )}

      {/* The matching seasonal PDF, where one exists for this guide. Buyers also get
          the first-time guide — that is the audience most likely to be reading this. */}
      {(kind === "buyer" || kind === "seller") && (
        <section className="section" style={{ background:'var(--bg-elev)' }}>
          {kind === "buyer" && (
            <div style={{ marginBottom: 96 }}>
              <StarterGuideSection lang={lang} />
            </div>
          )}
          <MarketGuidesSection lang={lang} only={kind} />
        </section>
      )}

      <PageFAQ id={"guides/" + kind} lang={lang} />
    </div>
  );
}

// ---------- 1031 EXCHANGE landing ----------
function ExchangePage({ lang, go }) {
  return (
    <div className="page-fade">
      <header className="page-head">
        <div className="container">
          <div className="breadcrumbs"><a {...go.link("home")}>{lang==="en"?"Home":"首頁"}</a><span>/</span>{lang==="en"?"1031 Exchange":"1031 交換"}</div>
          <span className="eyebrow">{lang==="en"?"Investor Specialty":"投資專長"}</span>
          <h1 style={{ marginTop: 20 }}>{lang==="en" ? <>The <em>1031</em> Exchange.</> : <><em>1031</em> 交換</>}</h1>
          <p className="lede">{lang==="en"?"Defer capital gains on investment property — provided the calendar, paperwork and intermediary structure are exact. I handle each.":"投資性房產的資本利得遞延，前提是時程、文件與中介架構都精確無誤。這些細節，交給我來掌握。"}</p>
        </div>
      </header>
      <section className="section">
        <div className="container">
          <div className="grid-3">
            {[
              { n: "45", l: lang==="en"?"Days to identify":"天識別期", d: lang==="en"?"From the close of your relinquished property — written identification of replacement candidates.":"自交割日起算，須以書面指定替代房產。" },
              { n: "180", l: lang==="en"?"Days to close":"天完成交割", d: lang==="en"?"From the same close date — the replacement transaction must fund.":"自同一交割日起算，替代房產必須完成交割。" },
              { n: "200%", l: lang==="en"?"Identification cap":"識別上限", d: lang==="en"?"Combined value of identified properties cannot exceed 200% of relinquished value (unless 95% rule).":"識別房產合計價值不超過原房產 200%（除非適用 95% 規則）。" },
            ].map(c => (
              <div key={c.n} style={{ padding: 40, border:'1px solid var(--line)', background:'var(--bg-elev)' }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize: 96, color:'var(--brass)', lineHeight: 1, marginBottom: 8 }}>{c.n}</div>
                <div style={{ fontFamily:'var(--font-mono)', fontSize: 12, letterSpacing:'.18em', textTransform:'uppercase', color:'var(--ink-dim)', marginBottom: 16 }}>{c.l}</div>
                <p style={{ color:'var(--ink-dim)', lineHeight: 1.7 }}>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ background:'var(--bg-elev)' }}>
        <div className="container">
          <div className="sect-head">
            <div className="sect-head-title">
              <span className="eyebrow">{lang==="en"?"FAQ":"常見問題"}</span>
              <h2 style={{ marginTop: 16 }}>{lang==="en"?"What do investors ask about 1031 exchanges?":"1031 交換常見哪些問題？"}</h2>
            </div>
          </div>
          <FAQList items={D3.faqs.filter(f => f.g === "investing")} lang={lang} />
        </div>
      </section>
    </div>
  );
}

function FAQList({ items, lang }) {
  const [open, setOpen] = uS3(0);
  return (
    <div className="container-tight" style={{ padding: 0 }}>
      {items.map((f, i) => (
        <div key={i} className={"faq-item" + (open === i ? " open" : "")} onClick={() => setOpen(open === i ? -1 : i)}>
          <div className="faq-q"><h3>{zh(lang, f.qZh, f.q)}</h3><span className="toggle">+</span></div>
          <div className="faq-a">{zh(lang, f.aZh, f.a)}</div>
        </div>
      ))}
    </div>
  );
}

// Short FAQ section near the end of a page, from D.pageFaqs[id] (data.js). Renders
// nothing when the page has none; tools/build-pages.mjs writes the matching FAQPage
// JSON-LD from the same entry.
function PageFAQ({ id, lang, bg }) {
  const f = (D3.pageFaqs || {})[id];
  if (!f || !f.items || !f.items.length) return null;
  return (
    <section className="section" data-page-faq={id} style={bg ? { background:'var(--bg-elev)' } : null}>
      <div className="container">
        <div className="sect-head">
          <div className="sect-head-title">
            <span className="eyebrow">{lang==="en"?"FAQ":"常見問題"}</span>
            <h2 style={{ marginTop: 16 }}>{zh(lang, f.hZh, f.h)}</h2>
          </div>
        </div>
        <FAQList items={f.items} lang={lang} />
      </div>
    </section>
  );
}

window.JR_PAGES = { AboutPage, ArticlesPage, ArticleDetail, ArticleCard, GuideDetail, ExchangePage, FAQPage, FAQList, PageFAQ };
