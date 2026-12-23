/* global React */
const { useState: uS2, useEffect: uE2, useRef: uR2 } = React;
const { D: D2, ListingCard: LC } = window.JR_CORE;

// ---------- LISTINGS ----------
function ListingsPage({ lang, go, sub }) {
  // Default = sold (Jean's track record). Active is opt-in via /listings/active.
  const resolve = (s) => (s === "active" ? "active" : "sold");
  const [filter, setFilter] = uS2(resolve(sub));
  uE2(() => { setFilter(resolve(sub)); }, [sub]);
  const items = D2.listings.filter(l => l.status === filter);
  return (
    <div className="page-fade">
      <header className="page-head">
        <div className="container">
          <div className="breadcrumbs"><a {...go.link("home")}>{lang==="en"?"Home":"首頁"}</a><span>/</span>{lang==="en"?"Listings":"房源"}</div>
          <span className="eyebrow">{lang==="en"?"Curated Portfolio · San Diego":"精選房源 · 聖地牙哥"}</span>
          <h1 style={{ marginTop: 20 }}>{lang==="en" ? <>The <em>Listings</em></> : <>全部 <em>房源</em></>}</h1>
          <p className="lede">{lang==="en"?"Active representation, recent closings and rental opportunities across San Diego's coastal corridor and core urban neighborhoods.":"涵蓋聖地牙哥沿海與市區核心社區的在售、近期成交與出租房源。"}</p>
        </div>
      </header>
      <section className="section">
        <div className="container">
          <div className="filter-bar">
            {[["sold", lang==="en"?"Featured Homes":"精選房源"], ["active", lang==="en"?"For Sale":"在售"]].map(([k, l]) => (
              <button key={k} className={"filter-pill" + (filter===k?" active":"")} onClick={()=>{setFilter(k); go("listings" + (k==="sold"?"":"/"+k));}}>{l}</button>
            ))}
            <span className="filter-count">{items.length === 0 ? (lang==="en"?"none currently":"暫無") : (items.length + " " + (lang==="en"?"properties":"套房產"))}</span>
          </div>
          {filter === "active" && items.length === 0 ? (
            <div style={{ padding: '80px 32px', textAlign: 'center', border: '1px solid var(--line)', background: 'var(--bg-elev)' }}>
              <span className="eyebrow no-rule">{lang==="en"?"Coming Soon":"敬請期待"}</span>
              <h2 style={{ margin: '20px 0 16px' }}>{lang==="en"?<>New listings <em>on the way</em>.</>:<>新房源 <em>即將上線</em></>}</h2>
              <p className="lede" style={{ maxWidth: '52ch', margin: '0 auto 32px' }}>
                {lang==="en"
                  ? "Jean isn't actively representing any properties for sale at the moment. Get in touch to be the first to hear when the next listing comes to market — or to talk about selling your own home."
                  : "Jean 目前暫無在售房源。歡迎與我聯絡，下一套物件上市時第一時間通知您；若您正考慮出售自己的房子，也歡迎聊聊。"}
              </p>
              <a className="btn btn-primary arrow-right" {...go.link("contact")}>
                {lang==="en"?"Get on Jean's List":"加入 Jean 的優先名單"}
              </a>
            </div>
          ) : (
            <div className="grid-3">{items.map(l => <LC key={l.id} l={l} go={go} lang={lang} />)}</div>
          )}
          {filter === "sold" && (
            <>
              <div style={{ marginTop: 32, fontFamily:'var(--font-mono)', fontSize: 12, letterSpacing:'.18em', textTransform:'uppercase', color:'var(--ink-faint)' }}>
                {lang==="en"
                  ? <>Showing {items.length} closings, {items.filter(l => parseInt(String(l.price).replace(/\D/g, ""), 10) >= 1000000).length} of them ≥ $1M · {D2.agent.totalSold} total sales on Zillow</>
                  : <>顯示 {items.length} 套成交，其中 {items.filter(l => parseInt(String(l.price).replace(/\D/g, ""), 10) >= 1000000).length} 套 100 萬美元以上 · Zillow 總計 {D2.agent.totalSold} 套</>}
              </div>
              <div style={{ marginTop: 24, padding: 32, border: '1px solid var(--line)', background: 'var(--bg-elev)', display:'flex', justifyContent:'space-between', alignItems:'center', gap: 24, flexWrap:'wrap' }}>
                <div>
                  <span className="eyebrow">{lang==="en"?"Full Track Record":"完整成交記錄"}</span>
                  <h3 style={{ margin: '12px 0 6px' }}>{lang==="en"?D2.agent.totalSold + " closings on Zillow":"在 Zillow 檢視 " + D2.agent.totalSold + " 套成交"}</h3>
                  <p style={{ color:'var(--ink-dim)', fontSize: 14, maxWidth:'52ch' }}>{lang==="en"?"For complete deal history, photography and verified client reviews — my Zillow profile mirrors my full transaction archive.":"完整的成交紀錄、房源照片與經驗證的客戶評價，都同步在我的 Zillow 主頁。"}</p>
                </div>
                <a className="btn btn-ghost arrow-right" href={D2.agent.zillow} target="_blank" rel="noopener noreferrer">{lang==="en"?"View Zillow Profile":"檢視 Zillow 主頁"}</a>
              </div>
            </>
          )}
        </div>
      </section>

      <window.JR_PAGES.PageFAQ id={filter === "sold" ? "listings" : "listings/active"} lang={lang} bg />
    </div>
  );
}

// ---------- LISTING DETAIL ----------
function ListingDetail({ id, lang, go }) {
  // Previously this fell back to listings[0] — so any unknown or stale URL rendered
  // a completely different property as though it were the one requested.
  const l = D2.listings.find(x => x.id === id);
  if (!l) {
    return (
      <div className="page-fade">
        <header className="page-head">
          <div className="container-tight">
            <div className="breadcrumbs">
              <a {...go.link("listings")}>{lang==="en"?"Listings":"房源"}</a>
            </div>
            <h1 style={{ marginTop: 20 }}>{lang==="en"?"Listing not found":"找不到這筆房源"}</h1>
            <p className="lede">
              {lang==="en"
                ? "That listing may have closed or been removed. Jean's recent closings are on the listings page."
                : "這筆房源可能已成交或已下架。Jean 近期的成交紀錄都在房源頁面上。"}
            </p>
            <div style={{ marginTop: 28, display:'flex', gap: 16, flexWrap:'wrap' }}>
              <a className="btn btn-primary arrow-right" {...go.link("listings")}>
                {lang==="en"?"View closings":"檢視成交紀錄"}
              </a>
              <a className="btn btn-ghost" {...go.link("contact")}>
                {lang==="en"?"Ask Jean":"詢問 Jean"}
              </a>
            </div>
          </div>
        </header>
      </div>
    );
  }
  const SIDE = { list: lang==="zh" ? "賣方" : "Listing side", buy: lang==="zh" ? "買方" : "Buy side", both: lang==="zh" ? "買賣雙方" : "Both sides" };
  const specs = [
    [lang==="en"?"Type":"類型", l.type],
    [lang==="en"?"Beds":"臥室", l.beds],
    [lang==="en"?"Baths":"衛浴", l.baths],
    [lang==="en"?"Interior":"室內面積", l.sqft && l.sqft + (lang==="en" ? " sq ft" : " 平方英尺")],
    [lang==="en"?"Lot":"地坪", l.lot && l.lot + (lang==="en" ? " sq ft" : " 平方英尺")],
    [lang==="en"?"Closed":"成交時間", l.soldDate && l.soldDate.replace(" · ", "/")],
    [lang==="en"?"Represented":"代理方", l.side && SIDE[l.side]],
  ].filter(([, v]) => v !== undefined && v !== null && v !== "" && v !== "—");
  const heroImg = l.image ? encodeURI(l.image) : null;
  const heroStyle = heroImg
    ? { marginTop: 80, backgroundImage: "url(" + heroImg + ")", backgroundSize: "cover", backgroundPosition: "center" }
    : { marginTop: 80 };
  return (
    <div className="page-fade">
      <div className={"detail-hero" + (heroImg ? " has-image" : "")} style={heroStyle}>
        <div className="detail-hero-overlay"></div>
        <div className="detail-hero-content container">
          <div className="breadcrumbs"><a {...go.link("listings")}>{lang==="en"?"Listings":"房源"}</a><span>/</span>{l.street}</div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', gap: 40, flexWrap:'wrap' }}>
            <div>
              <span className="eyebrow">{lang==="zh" ? (l.status === "sold" ? "已成交" : l.status === "rent" ? "出租中" : "在售") : (l.status === "sold" ? "Closed" : l.status === "rent" ? "For Rent" : "Active")} · {l.area.split(",")[0]}</span>
              <h1 style={{ margin:'18px 0 10px', fontSize:'clamp(40px, 5vw, 64px)' }}>{l.street}</h1>
              <div style={{ color:'var(--ink-dim)', fontSize: 17 }}>{l.area}</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div className="listing-price" style={{ fontSize: 48 }}>{l.price}</div>
              <div className="listing-meta" style={{ borderTop:'none', justifyContent:'flex-end' }}>
                {l.beds && <span>{l.beds} {lang==="zh"?"房":"BD"}</span>}
                {l.baths && <span>{l.baths} {lang==="zh"?"衛":"BA"}</span>}
                {l.sqft && <span>{l.sqft} {lang==="zh"?"平方英尺":"SF"}</span>}
                {l.soldDate && <span>{lang==="zh"?"成交":"Closed"} {l.soldDate.replace(" · ", "/")}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="listing-detail-layout">
            <div>
              {/* Only facts that exist in the data. This block previously asserted a
                  hardcoded year built, garage, storey count and HOA status, plus a
                  paragraph describing a wine room and a limestone bath — applied to
                  every real, identifiable address Jean actually closed. */}
              <span className="eyebrow">{lang==="en"?"Property":"物件資料"}</span>
              <h2 style={{ margin:'20px 0 32px' }}>
                {l.ph || (l.status === "sold"
                  ? (lang==="en" ? "Closed by Jean Riley" : "由 Jean Riley 成交")
                  : (lang==="en" ? "Represented by Jean Riley" : "由 Jean Riley 代理"))}
              </h2>
              {specs.length > 0 && (
                <div style={{ display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap: 24, marginTop: 8, paddingTop: 32, borderTop:'1px solid var(--line)' }}>
                  {specs.map(([k, v]) => (
                    <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'12px 0', borderBottom:'1px solid var(--line)' }}>
                      <span style={{ fontFamily:'var(--font-mono)', fontSize: 12, letterSpacing:'.18em', textTransform:'uppercase', color:'var(--ink-faint)' }}>{k}</span>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
              )}
              <p style={{ color:'var(--ink-dim)', fontSize: 15, lineHeight: 1.8, marginTop: 32 }}>
                {l.status === "active" && l.url
                  ? (lang==="en"
                    ? <>Price, photos and full details for this home are on <a href={l.url} target="_blank" rel="noopener noreferrer" style={{color:'var(--brass)'}}>its Zillow listing</a>. To see it in person, contact Jean.</>
                    : <>這間房子的價格、照片與完整資料，請見 <a href={l.url} target="_blank" rel="noopener noreferrer" style={{color:'var(--brass)'}}>Zillow 上的房源頁面</a>。想實地看屋，請與 Jean 聯絡。</>)
                  : lang==="en"
                  ? <>Full details, photography and the verified transaction record for this and every other closing are on <a href={D2.agent.zillow} target="_blank" rel="noopener noreferrer" style={{color:'var(--brass)'}}>Jean's Zillow profile</a>.</>
                  : <>本物件與其他所有成交的完整資料、照片與經驗證的交易紀錄，都在 <a href={D2.agent.zillow} target="_blank" rel="noopener noreferrer" style={{color:'var(--brass)'}}>Jean 的 Zillow 主頁</a>。</>}
              </p>
            </div>
            <aside style={{ background:'var(--bg-elev)', padding: 32, border:'1px solid var(--line)', alignSelf:'start' }}>
              <div className="test-avatar" style={{ width:64, height:64, fontSize:24, marginBottom:16 }}>JR</div>
              <h4>Jean Riley</h4>
              <div style={{ color:'var(--ink-dim)', fontSize:13, marginBottom: 24 }}>{lang==="en"?"Listing Agent":"委託經紀"} · {D2.agent.brokerage}</div>
              <TourRequest l={l} lang={lang} go={go} />
              <a className="btn btn-ghost" style={{ width:'100%', justifyContent:'center' }} href={"tel:" + D2.agent.phone.replace(/[^0-9+]/g, "")}>{D2.agent.phone}</a>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

// ---------- TOUR REQUEST ----------
// "Schedule Tour" opens a short form in a modal on the listing itself; it used to send
// visitors to /contact/, where they had to start over (one left without sending, 12-23).
// The link keeps its /contact/ href, so without JS (or before hydration) it still works.
// Sends through the same Web3Forms + admin-copy helper as every other form (forms.jsx).
// stl-track.js logs the form's submit event as generate_lead (label = aria-label), so
// validation runs on the submit button's click: an invalid form never fires submit.
const TOUR_EMPTY = { name: "", email: "", phone: "", when: "", message: "" };
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function TourRequest({ l, lang, go }) {
  const en = lang !== "zh";
  // Sold homes can't be toured (12-23, Yufan): same form, asking for similar homes instead.
  const sold = l.status === "sold";
  const prefill = (lg) => sold
    ? (lg === "zh" ? "我想找類似 " + l.street + " 的房子。" : "I'm interested in homes like " + l.street + ".")
    : (lg === "zh" ? "我想預約參觀 " + l.street + "。" : "I'd like to tour " + l.street + ".");
  const [open, setOpen] = uS2(false);
  const [data, setData] = uS2(null); // null = not started; kept across close/reopen
  const [errors, setErrors] = uS2({});
  const [status, setStatus] = uS2("idle"); // idle | sending | sent | error
  const triggerRef = uR2(null);
  const link = go.link("contact");

  const openForm = (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (status === "sent") setStatus("idle");
    if (!data) setData({ ...TOUR_EMPTY, message: prefill(lang) });
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    if (status === "sent") { setData(null); setStatus("idle"); setErrors({}); }
    // Focus back on the button that opened it.
    setTimeout(() => { if (triggerRef.current) triggerRef.current.focus(); }, 0);
  };

  return (
    <>
      <a ref={triggerRef} className="btn btn-primary arrow-right" style={{ width:'100%', justifyContent:'center', marginBottom: 12 }}
        href={link.href} onClick={openForm} aria-haspopup="dialog">{sold ? (en ? "Ask About Similar Homes" : "詢問類似房源") : (en ? "Schedule Tour" : "預約看屋")}</a>
      {open && data && (
        <TourDialog l={l} en={en} sold={sold} data={data} setData={setData} errors={errors} setErrors={setErrors}
          status={status} setStatus={setStatus} onClose={close} />
      )}
    </>
  );
}

function TourDialog({ l, en, sold, data, setData, errors, setErrors, status, setStatus, onClose }) {
  const dlgRef = uR2(null);
  const refs = { name: uR2(null), email: uR2(null) };
  const titleId = "tour-title-" + l.id;
  const phone = D2.agent.phone;
  const tel = "tel:" + phone.replace(/[^0-9+]/g, "");

  const closeRef = uR2(onClose);
  closeRef.current = onClose;
  // After a successful send the form is replaced: put focus on the Close button.
  uE2(() => {
    if (status === "sent" && dlgRef.current) { const b = dlgRef.current.querySelector("button.tour-done"); if (b) b.focus(); }
  }, [status]);
  uE2(() => {
    const dlg = dlgRef.current;
    if (!dlg) return;
    if (dlg.showModal && !dlg.open) dlg.showModal();
    const lock = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    // Escape: the browser fires "cancel"; React state decides when it closes.
    const onCancel = (e) => { e.preventDefault(); closeRef.current(); };
    dlg.addEventListener("cancel", onCancel);
    const first = dlg.querySelector("input:not([type=checkbox]), button.tour-done");
    if (first) first.focus();
    return () => { dlg.removeEventListener("cancel", onCancel); document.documentElement.style.overflow = lock; };
  }, []);

  const set = (k) => (e) => {
    const v = e.target.value;
    setData(d => ({ ...d, [k]: v }));
    if (errors[k]) setErrors(er => ({ ...er, [k]: "" }));
  };

  const validate = () => {
    const er = {};
    if (!data.name.trim()) er.name = en ? "Please enter your name." : "請填寫姓名。";
    if (!data.email.trim()) er.email = en ? "Please enter your email." : "請填寫電子郵件。";
    else if (!EMAIL_RE.test(data.email.trim())) er.email = en ? "Please check your email address." : "電子郵件格式不正確，請再確認。";
    setErrors(er);
    const bad = ["name", "email"].find(k => er[k]);
    if (bad && refs[bad].current) refs[bad].current.focus();
    return !bad;
  };

  const onSubmitClick = (e) => { if (status === "sending" || !validate()) e.preventDefault(); };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const bot = e.currentTarget.elements.botcheck && e.currentTarget.elements.botcheck.checked;
    setStatus("sending");
    const address = l.street + ", " + l.area;
    try {
      await window.JR_FORMS.submitLead({
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        listing: address + " (" + l.id + ")",
        listing_url: location.origin + location.pathname,
        ...(sold ? {} : { preferred_time: data.when.trim() }),
        message: data.message.trim(),
        page_language: en ? "English" : "中文",
        ...(bot ? { botcheck: "on" } : {}),
      }, {
        subject: (sold ? "Similar homes request: " : "Tour request: ") + l.street + " (SoldByJean.com)",
        formName: sold ? "SoldByJean.com Similar Homes Request" : "SoldByJean.com Tour Request",
        interest: (sold ? "Similar homes request: " : "Tour request: ") + l.street,
      });
      setStatus("sent");
    } catch (_) {
      setStatus("error");
    }
  };

  const field = (k, label, props, optional) => {
    const err = errors[k];
    const id = "tour-" + k + "-" + l.id;
    return (
      <div className="input-row">
        <label htmlFor={id}>{label}{optional && <span className="tour-opt">{en ? " (optional)" : "（選填）"}</span>}</label>
        {k === "message"
          ? <textarea id={id} name={k} value={data[k]} onChange={set(k)} rows={3} />
          : <input id={id} name={k} ref={refs[k]} value={data[k]} onChange={set(k)}
              aria-invalid={err ? "true" : undefined} aria-describedby={err ? id + "-err" : undefined}
              aria-required={optional ? undefined : "true"} {...props} />}
        {err && <span id={id + "-err"} className="tour-err">{err}</span>}
      </div>
    );
  };

  return (
    <dialog ref={dlgRef} className="tour-dialog" aria-labelledby={titleId}
      onClick={(e) => { if (e.target === dlgRef.current) onClose(); }}>
      <div className="tour-inner">
        <button type="button" className="tour-close" onClick={onClose} aria-label={en ? "Close" : "關閉"}>×</button>
        <span className="eyebrow">{sold ? (en ? "Similar Homes" : "類似房源") : (en ? "Schedule a Tour" : "預約看屋")}</span>
        <h3 id={titleId} className="tour-title">{l.street}</h3>
        <div className="tour-area">{l.area}</div>
        {status === "sent" ? (
          <div className="tour-sent" role="status">
            <div className="tour-sent-head">{en ? "Thank you. Your request is with Jean." : sold ? "已收到，謝謝您。訊息已送到 Jean 手上。" : "已收到，謝謝您。預約已送到 Jean 手上。"}</div>
            <p>{en
              ? <>She will reply within one business day{sold ? "" : " to confirm a time"}. Need it sooner? Call <a href={tel}>{phone}</a>.</>
              : <>Jean 會在一個工作日內回覆{sold ? "" : "，與您確認時間"}。急件請直接致電 <a href={tel}>{phone}</a>。</>}</p>
            <button type="button" className="btn btn-ghost tour-done" onClick={onClose}>{en ? "Close" : "關閉"}</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate aria-label={en ? "Tour request" : "預約看屋"}>
            <p className="tour-lede">{sold
              ? (en ? "This home has sold. Tell Jean what you're looking for and she will share similar homes." : "這間已成交。告訴 Jean 您想找的條件，她會推薦類似的房子。")
              : (en ? "Send Jean a few details and she will confirm a time with you." : "留下聯絡方式，Jean 會親自與您確認看屋時間。")}</p>
            <div className="form-row-2">
              {field("name", en ? "Name" : "姓名", { autoComplete: "name" })}
              {field("phone", en ? "Phone" : "電話", { type: "tel", autoComplete: "tel" }, true)}
            </div>
            {field("email", en ? "Email" : "電子郵件", { type: "email", autoComplete: "email", inputMode: "email" })}
            {!sold && field("when", en ? "Preferred date and time" : "希望看屋時間", { placeholder: en ? "e.g. Saturday afternoon" : "例如：週六下午" }, true)}
            {field("message", en ? "Message" : "訊息", null, true)}
            {/* Honeypot: hidden from people; bots tick it and Web3Forms drops the submission. */}
            <input type="checkbox" name="botcheck" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />
            {status === "error" && (
              <div className="form-status error" role="alert">
                {en
                  ? <>That didn't send. Please try again, or call <a href={tel}>{phone}</a> or message Jean on LINE ({D2.agent.lineId}).</>
                  : <>傳送失敗。請再試一次，或致電 <a href={tel}>{phone}</a>、透過 LINE（{D2.agent.lineId}）留言。</>}
              </div>
            )}
            <button type="submit" className="btn btn-primary arrow-right tour-submit" onClick={onSubmitClick}
              disabled={status === "sending"} aria-disabled={status === "sending" ? "true" : undefined}>
              {status === "sending" ? (en ? "Sending…" : "傳送中…") : status === "error" ? (en ? "Try Again" : "再試一次") : sold ? (en ? "Send Request" : "送出") : (en ? "Send Tour Request" : "送出預約")}
            </button>
            <p className="est-note">{en ? "Goes directly to Jean's inbox." : "直接送到 Jean 的信箱。"}</p>
          </form>
        )}
      </div>
    </dialog>
  );
}

window.JR_LISTINGS = { ListingsPage, ListingDetail };
