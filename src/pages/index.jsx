import SiteHeader from "../components/SiteHeader.js";
import SiteFooter from "../components/SiteFooter.js";

function JobmanDeliveryDiagram({ resolved = false }) {
  return (
    <div className={resolved ? "struggle-flow struggle-flow-resolved" : "struggle-flow"} role="img" aria-label={resolved ? "HR, accounting, compliance, legal, IT and other vendors connect to the client through Jobman Global." : "Vendor relationships transform from fragmented direct client connections into one accountable path through Jobman Global."}>{"\n              "}
      <div className="struggle-stage-label initial">Fragmented model · every vendor reaches the client</div>{"\n              "}
      <div className="struggle-stage-label resolved">The Jobman model · one accountable window</div>{"\n              "}
      <div className="struggle-canvas">{"\n                "}
        <span className="struggle-vendor v1">HR function</span><span className="struggle-vendor v2">Accounting</span><span className="struggle-vendor v3">Compliance</span><span className="struggle-vendor v4">Legal</span><span className="struggle-vendor v5">IT</span><span className="struggle-vendor v6">Other vendors</span>{"\n                "}
        <svg className="struggle-lines" viewBox="0 0 650 400" preserveAspectRatio="none" aria-hidden="true">{"\n                  "}
          <g className="direct"><path className="base" d="M130 15 C340 15 390 200 510 200" /><path className="base" d="M130 83 C340 83 410 200 510 200" /><path className="base" d="M130 151 C350 151 430 200 510 200" /><path className="base" d="M130 219 C350 219 430 200 510 200" /><path className="base" d="M130 287 C340 287 410 200 510 200" /><path className="base" d="M130 355 C340 355 390 200 510 200" /><path className="flow" d="M130 15 C340 15 390 200 510 200" /><path className="flow" d="M130 83 C340 83 410 200 510 200" /><path className="flow" d="M130 151 C350 151 430 200 510 200" /><path className="flow" d="M130 219 C350 219 430 200 510 200" /><path className="flow" d="M130 287 C340 287 410 200 510 200" /><path className="flow" d="M130 355 C340 355 390 200 510 200" /></g>{"\n                  "}
          <g className="routed"><path className="base" d="M130 15 C260 15 300 200 390 200" /><path className="base" d="M130 83 C270 83 310 200 390 200" /><path className="base" d="M130 151 C280 151 320 200 390 200" /><path className="base" d="M130 219 C280 219 320 200 390 200" /><path className="base" d="M130 287 C270 287 310 200 390 200" /><path className="base" d="M130 355 C260 355 300 200 390 200" /><path className="base" d="M425 200 C485 200 530 200 578 200" /><path className="flow" d="M130 15 C260 15 300 200 390 200" /><path className="flow" d="M130 83 C270 83 310 200 390 200" /><path className="flow" d="M130 151 C280 151 320 200 390 200" /><path className="flow" d="M130 219 C280 219 320 200 390 200" /><path className="flow" d="M130 287 C270 287 310 200 390 200" /><path className="flow" d="M130 355 C260 355 300 200 390 200" /><path className="flow" d="M425 200 C485 200 530 200 578 200" /></g>{"\n                "}
        </svg>{"\n                "}
        <div className="struggle-split-ring" aria-hidden="true"></div><div className="struggle-node jobman">Jobman<br />Global</div><div className="struggle-node client">Client</div>{"\n              "}
      </div>{"\n              "}
      <div className="struggle-status">Many functions · one partner · one window</div>{"\n            "}
    </div>
  );
}

export default function IndexPage({ css, structuredData, interaction, cloudflare }) {
  return (
    <html lang="en">{"\n  "}
  <head>{"\n  "}
  <title>Jobman Global | Your India Business Partner — From Market Entry to Everyday Operations</title>{"\n  "}
  <meta name="description" content="Jobman Global helps international companies enter, establish and operate in India via EOR and legal entity setup, and supports Indian businesses with talent, accounting, compliance and workplace operations." />{"\n  "}
  <meta name="keywords" content="Jobman Global, India business partner, India market entry, Employer of Record India, EOR India, PEO India, company incorporation India, GCC setup India, Pan-India staffing, Europe desk Basel" />{"\n  "}
  <link rel="canonical" href="https://jobmanglobal.com/" />{"\n  "}
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />{"\n"}
{"\n  "}
  {/* OpenGraph / Facebook / LinkedIn */}{"\n  "}
  <meta property="og:site_name" content="Jobman Global" />{"\n  "}
  <meta property="og:type" content="website" />{"\n  "}
  <meta property="og:url" content="https://jobmanglobal.com/" />{"\n  "}
  <meta property="og:title" content="Jobman Global | Your India Business Partner — From Market Entry to Everyday Operations" />{"\n  "}
  <meta property="og:description" content="Jobman Global helps international companies enter, establish and operate in India via EOR and legal entity setup, and supports Indian businesses with talent, accounting, compliance and workplace operations." />{"\n  "}
  <meta property="og:image" content="https://jobmanglobal.com/logo%20with%20tagline.png" />{"\n  "}
  <meta property="og:locale" content="en_US" />{"\n"}
{"\n  "}
  {/* Twitter / X */}{"\n  "}
  <meta name="twitter:card" content="summary_large_image" />{"\n  "}
  <meta name="twitter:title" content="Jobman Global | Your India Business Partner — From Market Entry to Everyday Operations" />{"\n  "}
  <meta name="twitter:description" content="Jobman Global helps international companies enter, establish and operate in India via EOR and legal entity setup, and supports Indian businesses with talent, accounting, compliance and workplace operations." />{"\n  "}
  <meta name="twitter:image" content="https://jobmanglobal.com/logo%20with%20tagline.png" />{"\n"}
{"\n  "}
  {/* Geographic & Pan-India Meta (GEO) */}{"\n  "}
  <meta name="geo.region" content="IN-KA" />{"\n  "}
  <meta name="geo.placename" content="Bengaluru, Karnataka, India" />{"\n  "}
  <meta name="geo.position" content="12.9716;77.5946" />{"\n  "}
  <meta name="ICBM" content="12.9716, 77.5946" />{"\n  "}
  <meta name="coverage" content="India, Switzerland, United States, United Kingdom, Singapore, Australia, United Arab Emirates, Europe" />{"\n  "}
  <meta name="distribution" content="Global" />{"\n  "}
  <meta name="target" content="all" />{"\n"}
{"\n  "}
  {/* AI & Generative Engine Directives (AEO & LLM Spec) */}{"\n  "}
  <link rel="alternate" type="text/markdown" href="llms.txt" title="LLM Context Documentation" />{"\n"}
{"\n  "}
  {/* Schema.org Structured Data (JSON-LD) */}{"\n  "}
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />{"\n"}
{/* OpenGraph / Facebook / LinkedIn */}{"\n  "}
  {"\n  "}
  {"\n  "}
  {"\n  "}
  {"\n  "}
  {"\n  "}
  {"\n  "}
  {"\n"}
{"\n  "}
  {/* Twitter / X */}{"\n  "}
  {"\n  "}
  {"\n  "}
  {"\n  "}
  {"\n"}
{"\n  "}
  {/* Geographic & Pan-India Meta (GEO) */}{"\n  "}
  {"\n  "}
  {"\n  "}
  {"\n  "}
  {"\n  "}
  <meta name="coverage" content="India, Switzerland, United States, United Kingdom, Singapore, Australia, United Arab Emirates, Europe" />{"\n  "}
  <meta name="distribution" content="Global" />{"\n  "}
  <meta name="target" content="all" />{"\n"}
{"\n  "}
  {/* AI & Generative Engine Directives (AEO & LLM Spec) */}{"\n  "}
  <link rel="alternate" type="text/markdown" href="llms.txt" title="LLM Context Documentation" />{"\n"}
{"\n  "}
  {/* Schema.org Structured Data (JSON-LD) */}{"\n  "}
  {"\n"}
<meta charSet="utf-8" />{"\n    "}
    <meta name="viewport" content="width=device-width, initial-scale=1" />{"\n    "}
    {"\n    "}
    {"\n    "}
    <meta name="theme-color" content="#052d4c" />{"\n    "}
    <link rel="icon" href="favicon.ico" sizes="any" />{"\n    "}
    <link rel="icon" href="favicon-32x32.png" sizes="32x32" type="image/png" />{"\n    "}
    <link rel="icon" href="favicon-16x16.png" sizes="16x16" type="image/png" />{"\n    "}
    <link rel="apple-touch-icon" href="apple-touch-icon.png" />{"\n    "}
    <link rel="preconnect" href="https://fonts.googleapis.com" />{"\n    "}
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />{"\n    "}
    <link href={"https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400;8..60,500;8..60,600;8..60,700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap"} rel="stylesheet" />{"\n    "}
    <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js");' }} />{"\n    "}
    <style dangerouslySetInnerHTML={{ __html: css }} />{"\n    "}
    <link rel="stylesheet" href="footer.css%3Fv=20261206.css" />{"\n    "}
    <link rel="alternate" type="text/markdown" href="llms.txt" title="LLM Context Documentation" />{"\n  "}
  <link rel="stylesheet" href="jg-assist.css%3Fv=20261209.css" />{"\n  "}
  {"\n  "}
  <script defer src="jg-assist.js%3Fv=20261227.1"></script>{"\n"}
</head>{"\n  "}
  <body>{"\n    "}
    <div className="progress" aria-hidden="true"></div>{"\n    "}
    <a className="skip-link" href="#top">Skip to content</a>{"\n"}
{"\n    "}
    <SiteHeader />{"\n"}
{"\n    "}
    <main id="top">{"\n      "}
      <section className="hero section-animate" id="home-overview">{"\n        "}
        <div className="hero-media" aria-hidden="true"><i></i><i></i><i></i></div>{"\n        "}
        <div className="hero-content">{"\n          "}
          <div>{"\n            "}
            <p className="eyebrow">India-first delivery. Global reach.</p>{"\n            "}
            <h1 data-split="">One Partner to Enter, Operate and Grow in India</h1>{"\n            "}
            <p className="hero-copy">Jobman Global helps international companies establish and manage operations in India, while supporting Indian startups and established businesses with integrated people, finance, compliance and workplace solutions.</p>{"\n            "}
            <div className="hero-actions">
              <a className="cta-btn" href="/contact"><span>Request an Introductory Call</span>{" "}<span className="cxo-arrow" aria-hidden="true">→</span></a>
              <a className="cta-link" href="#services"><span>Explore our services</span>{" "}<span aria-hidden="true">→</span></a>
            </div>
          </div>{"\n          "}
          <div className="aflow">{"\n            "}
            <svg viewBox="0 0 900 520" focusable="false" aria-hidden="true">{"\n              "}
              <circle className="ring" cx="510" cy="260" r="86" />{"\n              "}
              <circle className="ring rev" cx="510" cy="260" r="118" />{"\n              "}
              <path className="wire" style={{ "--k": "0" }} pathLength="100" d="M380 50 C 440 50, 462 260, 510 260" />{"\n              "}
              <path className="wire" style={{ "--k": "1" }} pathLength="100" d="M380 155 C 440 155, 462 260, 510 260" />{"\n              "}
              <path className="wire" style={{ "--k": "2" }} pathLength="100" d="M380 260 H 510" />{"\n              "}
              <path className="wire" style={{ "--k": "3" }} pathLength="100" d="M380 365 C 440 365, 462 260, 510 260" />{"\n              "}
              <path className="wire" style={{ "--k": "4" }} pathLength="100" d="M380 470 C 440 470, 462 260, 510 260" />{"\n              "}
              <path className="wire" style={{ "--k": "5" }} pathLength="100" d="M640 50 C 580 50, 558 260, 510 260" />{"\n              "}
              <path className="wire" style={{ "--k": "6" }} pathLength="100" d="M640 155 C 580 155, 558 260, 510 260" />{"\n              "}
              <path className="wire" style={{ "--k": "7" }} pathLength="100" d="M640 260 H 510" />{"\n              "}
              <path className="wire" style={{ "--k": "8" }} pathLength="100" d="M640 365 C 580 365, 558 260, 510 260" />{"\n              "}
              <path className="wire" style={{ "--k": "9" }} pathLength="100" d="M640 470 C 580 470, 558 260, 510 260" />{"\n              "}
              <path className="pulse" style={{ "--k": "0" }} pathLength="100" d="M380 50 C 440 50, 462 260, 510 260" />{"\n              "}
              <path className="pulse" style={{ "--k": "1" }} pathLength="100" d="M380 155 C 440 155, 462 260, 510 260" />{"\n              "}
              <path className="pulse" style={{ "--k": "2" }} pathLength="100" d="M380 260 H 510" />{"\n              "}
              <path className="pulse" style={{ "--k": "3" }} pathLength="100" d="M380 365 C 440 365, 462 260, 510 260" />{"\n              "}
              <path className="pulse" style={{ "--k": "4" }} pathLength="100" d="M380 470 C 440 470, 462 260, 510 260" />{"\n              "}
              <path className="pulse" style={{ "--k": "5" }} pathLength="100" d="M640 50 C 580 50, 558 260, 510 260" />{"\n              "}
              <path className="pulse" style={{ "--k": "6" }} pathLength="100" d="M640 155 C 580 155, 558 260, 510 260" />{"\n              "}
              <path className="pulse" style={{ "--k": "7" }} pathLength="100" d="M640 260 H 510" />{"\n              "}
              <path className="pulse" style={{ "--k": "8" }} pathLength="100" d="M640 365 C 580 365, 558 260, 510 260" />{"\n              "}
              <path className="pulse" style={{ "--k": "9" }} pathLength="100" d="M640 470 C 580 470, 558 260, 510 260" />{"\n              "}
              <circle className="tap" style={{ "--k": "0" }} cx="380" cy="50" r="4" /><circle className="tap" style={{ "--k": "1" }} cx="380" cy="155" r="4" />{"\n              "}
              <circle className="tap" style={{ "--k": "2" }} cx="380" cy="260" r="4" /><circle className="tap" style={{ "--k": "3" }} cx="380" cy="365" r="4" />{"\n              "}
              <circle className="tap" style={{ "--k": "4" }} cx="380" cy="470" r="4" />{"\n              "}
              <circle className="tap" style={{ "--k": "5" }} cx="640" cy="50" r="4" /><circle className="tap" style={{ "--k": "6" }} cx="640" cy="155" r="4" />{"\n              "}
              <circle className="tap" style={{ "--k": "7" }} cx="640" cy="260" r="4" /><circle className="tap" style={{ "--k": "8" }} cx="640" cy="365" r="4" />{"\n              "}
              <circle className="tap" style={{ "--k": "9" }} cx="640" cy="470" r="4" />{"\n              "}
              <circle className="halo" cx="510" cy="260" r="54" />{"\n              "}
              <circle className="node" cx="510" cy="260" r="54" />{"\n              "}
              <image className="node-mark" href="jobman-mark.png" x="474" y="224" width="72" height="72" />{"\n            "}
            </svg>{"\n            "}
            <a className="lbl l p1" href="/talent-solutions" style={{ "--k": "0" }} title={"Explore Specialist & Executive Recruitment"}>Talent Solutions</a>{"\n            "}
            <a className="lbl l p2" href="/staffing-eor" style={{ "--k": "1" }} title={"Explore HR Policies & Employment Models"}>HR Policies &amp; Manuals</a>{"\n            "}
            <a className="lbl l p3" href="/finance-accounting" style={{ "--k": "2" }} title={"Explore Payroll & Statutory Compliance"}>Payroll &amp; Statutory</a>{"\n            "}
            <a className="lbl l p4" href="/marketing-advisory" style={{ "--k": "3" }} title={"Explore Entity Incorporation & Registrations"}>Incorporation &amp; registration</a>{"\n            "}
            <a className="lbl l p5" href="/finance-accounting" style={{ "--k": "4" }} title={"Explore Accounting & Financial Governance"}>Accounting &amp; Finance</a>{"\n            "}
            <a className="lbl r p1" href="/marketing-advisory" style={{ "--k": "5" }} title={"Explore Corporate & Labour Legal Advisory"}>Legal</a>{"\n            "}
            <a className="lbl r p2" href="/workplace-solutions" style={{ "--k": "6" }} title={"Explore Managed Workplace & IT Infrastructure"}>Workspace &amp; IT</a>{"\n            "}
            <a className="lbl r p3" href="/workplace-solutions" style={{ "--k": "7" }} title={"Explore Expatriate Visas & Relocation Support"}>Expat Support</a>{"\n            "}
            <a className="lbl r p4" href="/workplace-solutions" style={{ "--k": "8" }} title="Explore Comprehensive Corporate Insurance">Insurance</a>{"\n            "}
            <a className="lbl r p5" href="/marketing-advisory" style={{ "--k": "9" }} title="Explore Strategic India Market Advisory">Advisory</a>{"\n          "}
          </div>{"\n        "}
        </div>{"\n        "}
        <p className="hero-footnote">{"\n          "}
          <span>Bengaluru-based execution</span>{"\n          "}
          <span>India-wide delivery capability</span>{"\n          "}
          <span>European liaison in Basel</span>{"\n          "}
          <span>One service or an integrated solution</span>{"\n        "}
        </p>{"\n      "}
      </section>{"\n"}
{"\n      "}
      <section className="client-marquee client-proof" aria-labelledby="client-proof-label">{"\n        "}
        <p className="client-proof-label" id="client-proof-label">Trusted by</p>
        <div className="client-marquee-window">{"\n          "}
          <div className="client-marquee-track">{"\n            "}
            <div className="client-logo-set">{"\n              "}
              <span className="client-logo-item clean-bg"><img src="client-logos/finemake.png" alt="Finemake" /></span>{"\n              "}
              <span className="client-logo-item clean-bg"><img src="client-logos/fresenius-kabi.png" alt="Fresenius Kabi" /></span>{"\n              "}
              <span className="client-logo-item clean-bg"><img src="client-logos/mai.png" alt="Mai" /></span>{"\n              "}
              <span className="client-logo-item clean-bg"><img src="client-logos/kalp-studio.png" alt="Kalp Studio" /></span>{"\n              "}
              <span className="client-logo-item clean-bg"><img src="client-logos/ficus-pax.png" alt="Ficus Pax" /></span>{"\n              "}
              <span className="client-logo-item"><img src="client-logos/spectronic-plating.png" alt="Spectronic Plating" /></span>{"\n              "}
              <span className="client-logo-item metaspace"><img src="client-logos/metaspace.png" alt="Metaspace" /></span>{"\n              "}
              <span className="client-logo-item"><img src="client-logos/odessa.png" alt="Odessa" /></span>{"\n            "}
            </div>{"\n            "}
            <div className="client-logo-set" aria-hidden="true">{"\n              "}
              <span className="client-logo-item clean-bg"><img src="client-logos/finemake.png" alt="" /></span>{"\n              "}
              <span className="client-logo-item clean-bg"><img src="client-logos/fresenius-kabi.png" alt="" /></span>{"\n              "}
              <span className="client-logo-item clean-bg"><img src="client-logos/mai.png" alt="" /></span>{"\n              "}
              <span className="client-logo-item clean-bg"><img src="client-logos/kalp-studio.png" alt="" /></span>{"\n              "}
              <span className="client-logo-item clean-bg"><img src="client-logos/ficus-pax.png" alt="" /></span>{"\n              "}
              <span className="client-logo-item"><img src="client-logos/spectronic-plating.png" alt="" /></span>{"\n              "}
              <span className="client-logo-item metaspace"><img src="client-logos/metaspace.png" alt="" /></span>{"\n              "}
              <span className="client-logo-item"><img src="client-logos/odessa.png" alt="" /></span>{"\n            "}
            </div>{"\n          "}
          </div>{"\n        "}
        </div>{"\n      "}
      </section>{"\n"}
{"\n"}
      <section className="journey section-animate section-compact" id="india-journey">{"\n        "}
        <div className="wrap">{"\n          "}
          <div className="section-heading">{"\n            "}
            <p className="eyebrow">Where are you in your India journey?</p>{"\n            "}
            <div>{"\n              "}
              <h2 data-split="">Different Business Journeys. One Trusted Operating Partner.</h2>{"\n              "}
              <p className="lede">Whether you are entering a new market, building your first team or improving an established operation, start at the stage that fits your business.</p>{"\n            "}
            </div>{"\n          "}
          </div>{"\n"}
{"\n          "}
          <div className="journey-grid">
            <article className="spot journey-card">
              <figure className="journey-media"><img src="journey/international-businesses.jpg" alt="An international client team in a meeting room with a world map on screen" width="855" height="570" loading="lazy" decoding="async" /></figure>
              <div className="journey-body">
                <h3>International businesses</h3>
                <p>Test the market through EOR, establish your own legal entity or build a capability centre.</p>
                <a className="journey-link" href="/resources#entry-modes">Explore India entry →</a>
              </div>
            </article>
            <article className="spot journey-card">
              <figure className="journey-media"><img src="journey/indian-startups.jpg" alt="An Indian startup team planning together around a whiteboard" width="900" height="600" loading="lazy" decoding="async" /></figure>
              <div className="journey-body">
                <h3>Indian startups</h3>
                <p>Build the right team, financial discipline and operational foundations without overextending internal capacity.</p>
                <a className="journey-link" href="/resources#jobman-ecosystem">Explore startup support →</a>
              </div>
            </article>
            <article className="spot journey-card">
              <figure className="journey-media"><img src="journey/established-enterprises.jpg" alt="Leaders of an established Indian enterprise reviewing plans in a boardroom" width="900" height="600" loading="lazy" decoding="async" /></figure>
              <div className="journey-body">
                <h3>Established enterprises</h3>
                <p>Strengthen or scale talent, finance, governance and business operations through a coordinated partner.</p>
                <a className="journey-link" href="#services">Explore enterprise solutions →</a>
              </div>
            </article>
          </div>{"\n          "}
        </div>{"\n      "}
      </section>{"\n"}
{"\n      "}
      <section className="services section-animate lit" id="services">{"\n        "}
        <div className="wrap">{"\n          "}
          <div className="section-heading center">{"\n            "}
            <p className="eyebrow">Everything you need to run your business in India</p>{"\n            "}
            <div>{"\n              "}
              <h2 data-split="">Modular Capabilities. One Delivery Engine.</h2>{"\n              "}
              <p className="lede">Engage us for a single critical mandate—or combine multiple functions into one SLA-governed operating layer.</p>{"\n            "}
            </div>{"\n          "}
          </div>{"\n          "}
          <div className="service-grid">{"\n            "}
            <article id="market-entry-advisory-card" className="spot spot-dark">{"\n              "}
              <span className="service-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{"\n                  "}
                  <rect x="4" y="3" width="10" height="18" /><rect x="14" y="9" width="6" height="12" /><path d="M7 7h1M10 7h1M7 11h1M10 11h1M7 15h1M10 15h1" />{"\n                "}
                </svg>{"\n              "}
              </span>{"\n              "}
              <h3>Market Entry &amp; Advisory</h3>{"\n              "}
              <p>Choose the right structure for your India business and know what needs to be in place before you start operating.</p>{"\n              "}
              <small><a href="/marketing-advisory">Explore India Setup →</a></small>{"\n            "}
            </article>{"\n            "}
            <article id="eor-staffing" className="spot spot-dark">{"\n              "}
              <span className="service-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{"\n                  "}
                  <path d="M2 12l5-4 4 3 3-2 5 4-4 5-3-2-3 2-5-4z" /><path d="M9 11l2 2M13 9l2 2" />{"\n                "}
                </svg>{"\n              "}
              </span>{"\n              "}
              <h3>EOR &amp; Staffing</h3>{"\n              "}
              <p>Employ talent in India without establishing an entity or add flexible workforce capacity.</p>{"\n              "}
              <small><a href="/staffing-eor">Explore Deployment Models →</a></small>{"\n            "}
            </article>{"\n            "}
            <article id="talent-solutions" className="spot spot-dark">{"\n              "}
              <span className="service-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{"\n                  "}
                  <circle cx="9" cy="7" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3 21v-1.5C3 16.5 5.7 15 9 15s6 1.5 6 4.5V21" /><path d="M15.2 15.3c2.4.2 4.3 1.6 4.3 4.2V21" />{"\n                "}
                </svg>{"\n              "}
              </span>{"\n              "}
              <h3>Talent Solutions</h3>{"\n              "}
              <p>Leadership hiring, niche engineering pods, and vetted operational teams calibrated to Indian tech hubs.</p>{"\n              "}
              <small><a href="/talent-solutions">Explore Hiring models →</a></small>{"\n            "}
            </article>{"\n            "}
            <article id="finance-accounting" className="spot spot-dark">{"\n              "}
              <span className="service-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{"\n                  "}
                  <ellipse cx="9" cy="7" rx="6" ry="3" /><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7" /><path d="M3 12v5c0 1.7 2.7 3 6 3 2 0 3.8-.4 5-1.2" /><ellipse cx="17" cy="14" rx="4.2" ry="2.2" /><path d="M12.8 14v3.3c0 1.2 1.9 2.2 4.2 2.2s4.2-1 4.2-2.2V14" />{"\n                "}
                </svg>{"\n              "}
              </span>{"\n              "}
              <h3>Finance &amp; Accounting</h3>{"\n              "}
              <p>Audit-ready bookkeeping, GST/TDS/transfer-pricing compliance, and board-level monthly MIS, CFO level reporting.</p>{"\n              "}
              <small><a href="/finance-accounting">Explore Finance Support →</a></small>{"\n            "}
            </article>{"\n            "}
            <article id="workplace-solutions" className="spot spot-dark">{"\n              "}
              <span className="service-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{"\n                  "}
                  <rect x="3" y="4" width="8" height="17" /><rect x="13" y="10" width="8" height="11" /><path d="M6 8h2M6 12h2M6 16h2M16 14h2M16 18h2" />{"\n                "}
                </svg>{"\n              "}
              </span>{"\n              "}
              <h3>Workplace &amp; Operations</h3>{"\n              "}
              <p>Managed or self-leased office setups, IT hardware &amp; software provisioning, group insurance, expat onboarding, and vendor management etc.</p>{"\n              "}
              <small><a href="/workplace-solutions">Explore Workplace Options →</a></small>{"\n            "}
            </article>{"\n            "}
            <article id="gcc-partnerships" className="spot spot-dark">{"\n              "}
              <span className="service-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{"\n                  "}
                  <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3z" />{"\n                "}
                </svg>{"\n              "}
              </span>{"\n              "}
              <h3>GCC &amp; Partnerships</h3>{"\n              "}
              <p>Design, build and operate India capability centres aligned to your long-term model.</p>{"\n              "}
              <small><a href="/gcc">Explore GCC →</a></small>{"\n            "}
            </article>{"\n          "}
          </div>{"\n        "}
        </div>{"\n      "}
      </section>{"\n"}
{"\n"}
{"\n      "}
      <section className="why section-animate lit">{"\n        "}
        <div className="wrap">{"\n          "}
          <div className="section-heading center">{"\n            "}
            <p className="eyebrow">The Jobman Advantage</p>{"\n            "}
            <h2 data-split="">Built for Speed on the Ground and Governance in the Boardroom</h2>{"\n            "}
            <p className="lede">{"\n              "}
              {"Practical execution across functions for the entire mandate as we turn advice into action."}{"\n            "}
            </p>{"\n          "}
          </div>{"\n          "}
          <div className="why-grid">{"\n            "}
            <span className="spot spot-dark">{"\n              "}
              <div className="why-head">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                  "}
                  <path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /><path d="M3 17l9 5 9-5" />{"\n                "}
                </svg>{"\n                "}
                <h3>One Partner, integrated capabilities</h3>{"\n              "}
              </div>{"\n              "}
              <p>Replace 10–12 disconnected vendors with a single executive owner— ensuring zero finger-pointing, reduced coordination gaps and duplication enabling faster entry, hiring and operational setup.</p>{"\n            "}
            </span>{"\n            "}
            <span className="spot spot-dark">{"\n              "}
              <div className="why-head">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                  "}
                  <circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="0.8" />{"\n                "}
                </svg>{"\n                "}
                <h3>Technology-enabled</h3>{"\n              "}
              </div>{"\n              "}
              <p>Track your services, workflows and agreed service levels (SLAs) in one place. See what’s on track, what’s due next and where action is needed, without chasing updates across teams.</p>{"\n            "}
            </span>{"\n            "}
            <span className="spot spot-dark">{"\n              "}
              <div className="why-head">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                  "}
                  <circle cx="9" cy="7" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3 21v-1.5C3 16.5 5.7 15 9 15s6 1.5 6 4.5V21" /><path d="M15.2 15.3c2.4.2 4.3 1.6 4.3 4.2V21" />{"\n                "}
                </svg>{"\n                "}
                <h3>Expert Leadership Governance</h3>{"\n              "}
              </div>{"\n              "}
              <p>Your operations are directly overseen by seasoned specialists in Indian corporate law, HR, compliance and finance.</p>{"\n            "}
            </span>{"\n            "}
            <span className="spot spot-dark">{"\n              "}
              <div className="why-head">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                  "}
                  <path d="M4 7h16M4 12h16M4 17h16" /><circle cx="9" cy="7" r="2" fill="currentColor" stroke="none" /><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" /><circle cx="8" cy="17" r="2" fill="currentColor" stroke="none" />{"\n                "}
                </svg>{"\n                "}
                <h3>Transparent, Predictable Economics</h3>{"\n              "}
              </div>{"\n              "}
              <p>Flexible engagement models tailored to your roadmap—with clear unit-level deliverables, no hidden regulatory mark-ups, and no surprise line items. Choose one or multiple scope.</p>{"\n            "}
            </span>{"\n            "}
            <span className="spot spot-dark">{"\n              "}
              <div className="why-head">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                  "}
                  <path d="M12 3v18M6 7h12" /><path d="M6 7l-3 6a3 3 0 0 0 6 0l-3-6zM18 7l-3 6a3 3 0 0 0 6 0l-3-6z" />{"\n                "}
                </svg>{"\n                "}
                <h3>Compliance-First Architecture</h3>{"\n              "}
              </div>{"\n              "}
              <p>Uncompromising governance across all disciplines. Documented process, SLA driven TAT with review mechanism and complete audit trails.</p>{"\n            "}
            </span>{"\n            "}
            <span className="spot spot-dark">{"\n              "}
              <div className="why-head">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{"\n                  "}
                  <rect x="4" y="4" width="16" height="11" rx="1" /><path d="M2 19h20" />{"\n                "}
                </svg>{"\n                "}
                <h3>India reach, global alignment</h3>{"\n              "}
              </div>{"\n              "}
              <p>Seamless execution across India, aligned with global time-zone via Bengaluru and Basel (Switzerland). Operating at a 15-hour daily delivery cadence that supports international working hours.</p>{"\n            "}
            </span>{"\n          "}
          </div>{"\n        "}
        </div>{"\n      "}
      </section>{"\n"}
{"\n      "}
      <section className="engagement section-animate section-compact" id="engagement">{"\n        "}
        <div className="wrap">{"\n          "}
          <div className="engagement-intro">
            <div className="section-heading">{"\n            "}
              <p className="eyebrow">Why You Should Choose Jobman Global</p>{"\n            "}
              <div>{"\n              "}
                <h2 data-split="">Because managing India operations should not require managing multiple service providers</h2>{"\n              "}
                <p className="lede">Jobman Global brings market entry, people, compliance, finance and operational support under one accountable relationship—helping clients move faster, reduce coordination gaps and build a more dependable operating model.</p>{"\n            "}
              </div>{"\n          "}
            </div>
            <JobmanDeliveryDiagram />
          </div>
          <div className="engagement-cta">
            <a className="cta-btn" href="/resources#provider-comparison"><span>Check how many vendors you are dealing with</span>{" "}<span className="cxo-arrow" aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
      <div className="wrap">
        <hr className="engagement-divider roadmap-divider" />
      </div>
      <section className="engagement eng section-animate section-compact" id="engagement-models">{"\n        "}
        <div className="wrap">{"\n          "}
          <div className="section-heading">{"\n            "}
            <p className="eyebrow">Flexible engagement models</p>{"\n            "}
            <div>{"\n              "}
              <h2 data-split="">Engage us in the way that works for you.</h2>{"\n              "}
              <p className="lede">Select your engagement model, then choose the delivery mode that fits the assignment.</p>{"\n            "}
            </div>{"\n          "}
          </div>{"\n"}
{"\n          "}
          <div className="eng-group">
            <p className="eng-step"><span aria-hidden="true">01</span>Flexible engagement models</p>
            <div className="eng-models">
              <article className="eng-model">
                <span className="eng-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 21V4" /><path d="M5 4h11l-2 4 2 4H5" /></svg></span>
                <h3>Project-Based Engagement</h3>
                <p>Defined scope, timelines and deliverables without an ongoing commitment.</p>
                <p className="eng-best"><strong>Best for:</strong> One-off assignments, pilots and specific business needs.</p>
              </article>
              <article className="eng-model">
                <span className="eng-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1" /></svg></span>
                <h3>Managed Operations</h3>
                <p>You retain strategic control while we manage execution across one or multiple functions.</p>
                <p className="eng-best"><strong>Best for:</strong> Businesses seeking operational flexibility without expanding internal teams.</p>
              </article>
              <article className="eng-model">
                <span className="eng-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="7" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3 21v-1.5C3 16.5 5.7 15 9 15s6 1.5 6 4.5V21" /><path d="M15.2 15.3c2.4.2 4.3 1.6 4.3 4.2V21" /></svg></span>
                <h3>Dedicated Team</h3>
                <p>Exclusive resources aligned with your processes, working as an extension of your team.</p>
                <p className="eng-best"><strong>Best for:</strong> Recurring workloads requiring continuity and operational familiarity.</p>
              </article>
            </div>
          </div>
          <div className="eng-group">
            <p className="eng-step"><span aria-hidden="true">02</span>Delivery Modes</p>
            <div className="eng-modes">
              <article className="eng-mode">
                <span className="eng-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4" /></svg></span>
                <div><h3>On-Site</h3><p>Our professionals work from your premises, integrating with your teams, systems and processes.</p></div>
              </article>
              <article className="eng-mode">
                <span className="eng-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg></span>
                <div><h3>Remote</h3><p>Our in-house experts and specialist partners deliver through a coordinated, remote operating model.</p></div>
              </article>
              <article className="eng-mode">
                <span className="eng-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3" /><path d="M20 16H7l3 3" /></svg></span>
                <div><h3>Hybrid</h3><p>A strategic blend of on-site and remote to suit the assignment</p></div>
              </article>
            </div>
          </div>{"\n        "}
        </div>{"\n      "}
      </section>{"\n"}
{"\n      "}
      <section className="home-gbd section-animate section-compact" id="global-business-desk">
        <div className="wrap home-gbd-layout">
          <div className="home-gbd-copy">
            <p className="eyebrow">Global Business Desk</p>
            <h2 data-split="">Global access. India-based execution.</h2>
            <p className="lede">From Europe, North America, Asia-Pacific, the Middle East and other markets, we connect your leadership with India delivery. Our Basel liaison offers additional access for European clients.</p>
            <a className="home-gbd-btn" href="/global-india">Explore the Global Business Desk <span aria-hidden="true">→</span></a>
          </div>
          <figure className="home-gbd-visual gbd" role="img" aria-label="Global business corridors (Europe, Americas, Asia-Pacific, Middle East and Africa) connect to the Global Business Desk (Basel desk for European liaison, Bengaluru desk for India advisory and coordination), which feeds the India execution hub of in-house teams and associate partners">
            <p className="gbd-title"><span>Global Business Corridors</span></p>
            <div className="gbd-corridors"><span>Europe</span><span>Americas</span><span>Asia-Pacific</span><span>Middle East &amp; Africa</span></div>
            <div className="gbd-join" aria-hidden="true"><i /></div>
            <div className="gbd-desk">
              <p className="gbd-title gbd-title-lg"><span>Global Business Desk</span></p>
              <div className="gbd-offices">
                <div className="gbd-office"><img src="home/gbd-basel.jpg" alt="" width="172" height="128" loading="lazy" decoding="async" /><div><strong>Basel Desk</strong><span>European liaison</span></div></div>
                <div className="gbd-office"><img src="home/gbd-bengaluru.jpg" alt="" width="176" height="118" loading="lazy" decoding="async" /><div><strong>Bengaluru Desk</strong><span>India advisory &amp; coordination</span></div></div>
              </div>
            </div>
            <div className="gbd-stem" aria-hidden="true"><i /></div>
            <div className="gbd-hub"><strong>India Execution Hub</strong><span>In-house teams &amp; associate partners</span></div>
          </figure>
        </div>
      </section>{"\n"}
{"\n"}
      <section className="resources section-animate" id="resources">{"\n        "}
        <div className="wrap">{"\n          "}
          <div className="section-heading">{"\n            "}
            <p className="eyebrow">Before You Decide</p>{"\n            "}
            <div>{"\n              "}
              <h2 data-split="">Questions every CXO should ask.</h2>{"\n            "}
            </div>{"\n          "}
          </div>{"\n          "}
          <div className="cxo-groups">{"\n            "}
            <article className="cxo-group spot" aria-labelledby="cxo-group-1">{"\n              "}
              <header className="cxo-group-head">{"\n                "}
                <span className="cxo-group-step" aria-hidden="true">1</span>{"\n                "}
                <h3 id="cxo-group-1">For International Companies Entering India</h3>{"\n              "}
              </header>{"\n              "}
              <ol className="cxo-questions">{"\n                "}
                <li>Should we test the Indian market through an Employer of Record or establish our own legal entity?</li>{"\n                "}
                <li>Which entity structure and operating model best suit our activities, investment plans and long-term objectives?</li>{"\n                "}
                <li>What regulatory, tax, employment and compliance obligations will apply to our India operations?</li>{"\n                "}
                <li>What will be the complete cost of establishing, employing and operating in India—not only employee salaries?</li>{"\n                "}
                <li>Which location offers the right balance of talent, cost, infrastructure and business incentives?</li>{"\n                "}
                <li>How will recruitment, payroll, HR, accounting, compliance, workplace and ongoing operations be coordinated?</li>{"\n              "}
              </ol>{"\n            "}
            </article>{"\n            "}
            <article className="cxo-group spot" aria-labelledby="cxo-group-2">{"\n              "}
              <header className="cxo-group-head">{"\n                "}
                <span className="cxo-group-step" aria-hidden="true">2</span>{"\n                "}
                <h3 id="cxo-group-2">For Indian Entrepreneurs and Startups</h3>{"\n              "}
              </header>{"\n              "}
              <ol className="cxo-questions">{"\n                "}
                <li>Which legal structure, registrations and licences are appropriate for our business?</li>{"\n                "}
                <li>Do we have the right accounting systems, financial controls and reporting procedures in place?</li>{"\n                "}
                <li>Have we established the necessary HR policies, employment documentation, payroll and employee processes?</li>{"\n                "}
                <li>Are we meeting applicable tax, labour, corporate and statutory compliance requirements?</li>{"\n                "}
                <li>Can we hire and manage employees across different Indian states while maintaining consistent processes and compliance?</li>{"\n                "}
                <li>Is our operating structure designed to support growth without creating unnecessary cost or complexity?</li>{"\n              "}
              </ol>{"\n            "}
            </article>{"\n            "}
            <article className="cxo-group spot" aria-labelledby="cxo-group-3">{"\n              "}
              <header className="cxo-group-head">{"\n                "}
                <span className="cxo-group-step" aria-hidden="true">3</span>{"\n                "}
                <h3 id="cxo-group-3">For Existing Companies Operating in India</h3>{"\n              "}
              </header>{"\n              "}
              <ol className="cxo-questions">{"\n                "}
                <li>Are multiple service providers creating fragmented execution, duplicated effort or accountability gaps?</li>{"\n                "}
                <li>Are our HR, payroll, finance, legal and compliance functions properly connected?</li>{"\n                "}
                <li>Do we have accurate financial reporting and clear visibility of costs, liabilities and statutory obligations?</li>{"\n                "}
                <li>Are our employment practices and labour-law compliances aligned with the states in which we operate?</li>{"\n                "}
                <li>Which processes should be streamlined, consolidated or outsourced before we scale further?</li>{"\n                "}
                <li>Do we have one accountable partner coordinating execution across the services we engage?</li>{"\n              "}
              </ol>{"\n            "}
            </article>{"\n          "}
          </div>{"\n"}
{"\n          "}
          <p className="cxo-closing">Wherever you are in your India journey, asking the right questions helps create a clearer, compliant and more scalable path forward.</p>{"\n"}
{"\n          "}
          <div className="cxo-cta">{"\n            "}
            <p>Tell us what you are building; we will map the exact route in 45 minutes.</p>{"\n            "}
            <a className="cxo-cta-btn" href="/contact"><span className="cxo-label">Request Your India Roadmap</span>{" "}<span className="cxo-arrow" aria-hidden="true">→</span></a>{"\n          "}
          </div>{"\n        "}
        </div>{"\n      "}
      </section>{"\n"}
{"\n      "}
{"\n    "}
    </main>{"\n    "}
    <SiteFooter indiaEmailHref="https://jobmanglobal.com/cdn-cgi/l/email-protection#a3cacdc5cce3c9ccc1cec2cdc4cfccc1c2cf8dc0ccce" indiaEmailCode="157c7b737a557f7a7778747b72797a7774793b767a78" />{"\n"}
{"\n    "}
    <script data-cfasync="false" src="cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js"></script><script dangerouslySetInnerHTML={{ __html: interaction }} />{"\n  "}
  <script dangerouslySetInnerHTML={{ __html: cloudflare }} /></body>{"\n"}
</html>
  );
}
