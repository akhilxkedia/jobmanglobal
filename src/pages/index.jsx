import SiteHeader from "../components/SiteHeader.js";
import SiteFooter from "../components/SiteFooter.js";

function JobmanDeliveryDiagram({ resolved = false }) {
  return (
    <div className={resolved ? "struggle-flow struggle-flow-resolved" : "struggle-flow"} role="img" aria-label={resolved ? "HR, accounting, compliance, legal, IT and other vendors connect to the client through Jobman Global." : "Vendor relationships transform from fragmented direct client connections into one accountable path through Jobman Global."}>{"\n              "}
      <div className="struggle-stage-label initial">Fragmented reality · every vendor reaches the client</div>{"\n              "}
      <div className="struggle-stage-label resolved">The Jobman model · single accountable delivery framework</div>{"\n              "}
      <div className="struggle-canvas">{"\n                "}
        <span className="struggle-vendor v1">HR function</span><span className="struggle-vendor v2">Accounting</span><span className="struggle-vendor v3">Compliance</span><span className="struggle-vendor v4">Legal</span><span className="struggle-vendor v5">IT</span><span className="struggle-vendor v6">Other vendors</span>{"\n                "}
        <svg className="struggle-lines" viewBox="0 0 650 400" preserveAspectRatio="none" aria-hidden="true">{"\n                  "}
          <g className="direct"><path className="base" d="M130 15 C340 15 390 200 510 200" /><path className="base" d="M130 83 C340 83 410 200 510 200" /><path className="base" d="M130 151 C350 151 430 200 510 200" /><path className="base" d="M130 219 C350 219 430 200 510 200" /><path className="base" d="M130 287 C340 287 410 200 510 200" /><path className="base" d="M130 355 C340 355 390 200 510 200" /><path className="flow" d="M130 15 C340 15 390 200 510 200" /><path className="flow" d="M130 83 C340 83 410 200 510 200" /><path className="flow" d="M130 151 C350 151 430 200 510 200" /><path className="flow" d="M130 219 C350 219 430 200 510 200" /><path className="flow" d="M130 287 C340 287 410 200 510 200" /><path className="flow" d="M130 355 C340 355 390 200 510 200" /></g>{"\n                  "}
          <g className="routed"><path className="base" d="M130 15 C260 15 300 200 390 200" /><path className="base" d="M130 83 C270 83 310 200 390 200" /><path className="base" d="M130 151 C280 151 320 200 390 200" /><path className="base" d="M130 219 C280 219 320 200 390 200" /><path className="base" d="M130 287 C270 287 310 200 390 200" /><path className="base" d="M130 355 C260 355 300 200 390 200" /><path className="base" d="M425 200 C485 200 530 200 578 200" /><path className="flow" d="M130 15 C260 15 300 200 390 200" /><path className="flow" d="M130 83 C270 83 310 200 390 200" /><path className="flow" d="M130 151 C280 151 320 200 390 200" /><path className="flow" d="M130 219 C280 219 320 200 390 200" /><path className="flow" d="M130 287 C270 287 310 200 390 200" /><path className="flow" d="M130 355 C260 355 300 200 390 200" /><path className="flow" d="M425 200 C485 200 530 200 578 200" /></g>{"\n                "}
        </svg>{"\n                "}
        <div className="struggle-split-ring" aria-hidden="true"></div><div className="struggle-node jobman">Jobman<br />Global</div><div className="struggle-node client">Client</div>{"\n              "}
      </div>{"\n              "}
      <div className="struggle-status">Unified People, Legal, Tax &amp; Operational Delivery</div>{"\n            "}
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
  <link rel="canonical" href="index.html" />{"\n  "}
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />{"\n"}
{"\n  "}
  {/* OpenGraph / Facebook / LinkedIn */}{"\n  "}
  <meta property="og:site_name" content="Jobman Global" />{"\n  "}
  <meta property="og:type" content="website" />{"\n  "}
  <meta property="og:url" content="https://jg.aryanservices.com/" />{"\n  "}
  <meta property="og:title" content="Jobman Global | Your India Business Partner — From Market Entry to Everyday Operations" />{"\n  "}
  <meta property="og:description" content="Jobman Global helps international companies enter, establish and operate in India via EOR and legal entity setup, and supports Indian businesses with talent, accounting, compliance and workplace operations." />{"\n  "}
  <meta property="og:image" content="https://jg.aryanservices.com/logo%20with%20tagline.png" />{"\n  "}
  <meta property="og:locale" content="en_US" />{"\n"}
{"\n  "}
  {/* Twitter / X */}{"\n  "}
  <meta name="twitter:card" content="summary_large_image" />{"\n  "}
  <meta name="twitter:title" content="Jobman Global | Your India Business Partner — From Market Entry to Everyday Operations" />{"\n  "}
  <meta name="twitter:description" content="Jobman Global helps international companies enter, establish and operate in India via EOR and legal entity setup, and supports Indian businesses with talent, accounting, compliance and workplace operations." />{"\n  "}
  <meta name="twitter:image" content="https://jg.aryanservices.com/logo%20with%20tagline.png" />{"\n"}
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
    <link href={"https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..800&family=Source+Serif+4:opsz,wght@8..60,400;8..60,500;8..60,600;8..60,700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap"} rel="stylesheet" />{"\n    "}
    <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js");' }} />{"\n    "}
    <style dangerouslySetInnerHTML={{ __html: css }} />{"\n    "}
    <link rel="stylesheet" href="footer.css%3Fv=20261116.css" />{"\n    "}
    <link rel="alternate" type="text/markdown" href="llms.txt" title="LLM Context Documentation" />{"\n  "}
  <link rel="stylesheet" href="jg-assist.css%3Fv=20261118.css" />{"\n  "}
  {"\n  "}
  <script defer src="jg-assist.js%3Fv=20261130.3"></script>{"\n"}
</head>{"\n  "}
  <body>{"\n    "}
    <div className="progress" aria-hidden="true"></div>{"\n    "}
    <a className="skip-link" href="index.html#top">Skip to content</a>{"\n"}
{"\n    "}
    <SiteHeader />{"\n"}
{"\n    "}
    <main id="top">{"\n      "}
      <section className="hero section-animate" id="home-overview">{"\n        "}
        <div className="hero-media" aria-hidden="true"><i></i><i></i><i></i></div>{"\n        "}
        <div className="hero-content">{"\n          "}
          <div>{"\n            "}
            <p className="eyebrow">India-first delivery. Global reach.</p>{"\n            "}
            <h1 data-split="" style={{ fontFamily: "'Source Serif 4', serif", fontSize: "clamp(40px, 4.8vw, 64px)", fontWeight: "700", lineHeight: "1.15", color: "#052d4c", letterSpacing: "-0.025em", marginBottom: "22px" }}>One Partner to Enter, Operate and Grow in India</h1>{"\n            "}
            <p className="hero-copy" style={{ maxWidth: "880px", margin: "0 0 16px", color: "#1e293b" }}>Jobman Global helps international companies establish and manage operations in India, while supporting Indian startups and established businesses with integrated people, finance, compliance and workplace solutions.</p>{"\n            "}
            {"\n          "}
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
              <text className="node-text" x="510" y="271" textAnchor="middle">JG</text>{"\n            "}
            </svg>{"\n            "}
            <a className="lbl l p1" href="talent-solutions.html#talent-solutions-overview" style={{ "--k": "0" }} title={"Explore Specialist & Executive Recruitment"}>Talent Solutions</a>{"\n            "}
            <a className="lbl l p2" href="staffing-eor.html#staffing-eor-overview" style={{ "--k": "1" }} title={"Explore HR Policies & Employment Models"}>HR Policies &amp; Manuals</a>{"\n            "}
            <a className="lbl l p3" href="finance-accounting.html#finance-accounting-overview" style={{ "--k": "2" }} title={"Explore Payroll & Statutory Compliance"}>Payroll &amp; Statutory</a>{"\n            "}
            <a className="lbl l p4" href="marketing-advisory.html#market-entry-advisory" style={{ "--k": "3" }} title={"Explore Entity Incorporation & Registrations"}>Incorporation &amp; registration</a>{"\n            "}
            <a className="lbl l p5" href="finance-accounting.html#finance-accounting-overview" style={{ "--k": "4" }} title={"Explore Accounting & Financial Governance"}>Accounting &amp; Finance</a>{"\n            "}
            <a className="lbl r p1" href="marketing-advisory.html#market-entry-advisory" style={{ "--k": "5" }} title={"Explore Corporate & Labour Legal Advisory"}>Legal</a>{"\n            "}
            <a className="lbl r p2" href="workplace-solutions.html#workplace-solutions-overview" style={{ "--k": "6" }} title={"Explore Managed Workplace & IT Infrastructure"}>Workspace &amp; IT</a>{"\n            "}
            <a className="lbl r p3" href="workplace-solutions.html#workplace-solutions-overview" style={{ "--k": "7" }} title={"Explore Expatriate Visas & Relocation Support"}>Expat Support</a>{"\n            "}
            <a className="lbl r p4" href="workplace-solutions.html#workplace-solutions-overview" style={{ "--k": "8" }} title="Explore Comprehensive Corporate Insurance">Insurance</a>{"\n            "}
            <a className="lbl r p5" href="marketing-advisory.html#market-entry-advisory" style={{ "--k": "9" }} title="Explore Strategic India Market Advisory">Advisory</a>{"\n          "}
          </div>{"\n        "}
        </div>{"\n        "}
        <div className="wrap hero-roadmap">
          <div className="cxo-cta">
            <p>15-minute confidential scoping call. No generic brochures—just a clear route tailored to your stage.</p>
            <a className="cxo-cta-btn" href="contact.html#contact"><span>Request Your India Roadmap</span>{" "}<span className="cxo-arrow" aria-hidden="true">→</span></a>
          </div>
        </div>{"\n        "}
        <p className="hero-footnote">{"\n          "}
          <span>Bengaluru-based execution</span>{"\n          "}
          <span>India-wide delivery capability</span>{"\n          "}
          <span>European liaison in Basel</span>{"\n          "}
          <span>One service or an integrated solution</span>{"\n        "}
        </p>{"\n      "}
      </section>{"\n"}
{"\n      "}
      <section className="journey section-animate" id="india-journey" style={{ background: "#fafbfc", paddingTop: "clamp(40px, 4vw, 64px)", paddingBottom: "clamp(40px, 4vw, 64px)" }}>{"\n        "}
        <div className="wrap">{"\n          "}
          <div className="section-heading">{"\n            "}
            <p className="eyebrow">Where are you in your India journey?</p>{"\n            "}
            <div>{"\n              "}
              <h2 data-split="">Enter India or Scale Within It. One Unified Engine.</h2>{"\n            "}
            </div>{"\n          "}
          </div>{"\n"}
{"\n          "}
          <div className="journey-grid">
            <article className="spot">
              <h3>Foreign Companies Entering or Scaling in India</h3>
              <p>Whether you are making your first hires in India via compliant EOR, incorporating an entity or a subsidiary, or building a dedicated Global Capability Center (GCC), Jobman Global eliminates cross-border friction. We unify market entry, talent acquisition, payroll, accounting, regulatory governance, and workplace operations under one accountable partner—including seamless migration from existing providers.</p>
              <a className="journey-link" href="resources.html#entry-modes">Explore Entry Route →</a>
            </article>
            <article className="spot">
              <h3>Indian Startups &amp; Enterprises</h3>
              <p>Scale distributed teams across India without administrative drag. From deploying multi-state talent via EOR to consolidating HR, payroll, statutory compliance, finance, and workplace operations, we replace fragmented vendors with one integrated execution layer—freeing founders and leadership teams to focus entirely on product, customers, and growth.</p>
              <a className="journey-link" href="#services">Build Your Foundation →</a>
            </article>
          </div>{"\n          "}
          <div className="journey-note">{"\n            "}
            <p>Wherever you stand today, Jobman Global helps you choose and execute the right operating route—whether through EOR or your own legal entity—backed by integrated market-entry advisory, dependable HR and talent, legal, statutory compliance, finance, workplace operations and supports every stage of your journey in India.</p>{"\n          "}
          </div>{"\n        "}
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
              <small><a href="marketing-advisory.html#market-entry-advisory">Explore India Setup →</a></small>{"\n            "}
            </article>{"\n            "}
            <article id="eor-staffing" className="spot spot-dark">{"\n              "}
              <span className="service-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{"\n                  "}
                  <path d="M2 12l5-4 4 3 3-2 5 4-4 5-3-2-3 2-5-4z" /><path d="M9 11l2 2M13 9l2 2" />{"\n                "}
                </svg>{"\n              "}
              </span>{"\n              "}
              <h3>EOR &amp; Staffing</h3>{"\n              "}
              <p>Employ talent in India without establishing an entity or add flexible workforce capacity.</p>{"\n              "}
              <small><a href="staffing-eor.html#staffing-eor-overview">Explore Deployment Models →</a></small>{"\n            "}
            </article>{"\n            "}
            <article id="talent-solutions" className="spot spot-dark">{"\n              "}
              <span className="service-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{"\n                  "}
                  <circle cx="9" cy="7" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3 21v-1.5C3 16.5 5.7 15 9 15s6 1.5 6 4.5V21" /><path d="M15.2 15.3c2.4.2 4.3 1.6 4.3 4.2V21" />{"\n                "}
                </svg>{"\n              "}
              </span>{"\n              "}
              <h3>Talent Solutions</h3>{"\n              "}
              <p>Leadership hiring, niche engineering pods, and vetted operational teams calibrated to Indian tech hubs.</p>{"\n              "}
              <small><a href="talent-solutions.html#talent-solutions-overview">Explore Hiring models →</a></small>{"\n            "}
            </article>{"\n            "}
            <article id="finance-accounting" className="spot spot-dark">{"\n              "}
              <span className="service-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{"\n                  "}
                  <ellipse cx="9" cy="7" rx="6" ry="3" /><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7" /><path d="M3 12v5c0 1.7 2.7 3 6 3 2 0 3.8-.4 5-1.2" /><ellipse cx="17" cy="14" rx="4.2" ry="2.2" /><path d="M12.8 14v3.3c0 1.2 1.9 2.2 4.2 2.2s4.2-1 4.2-2.2V14" />{"\n                "}
                </svg>{"\n              "}
              </span>{"\n              "}
              <h3>Finance &amp; Accounting</h3>{"\n              "}
              <p>Audit-ready bookkeeping, GST/TDS/transfer-pricing compliance, and board-level monthly MIS, CFO level reporting.</p>{"\n              "}
              <small><a href="finance-accounting.html#finance-accounting-overview">Explore Finance Support →</a></small>{"\n            "}
            </article>{"\n            "}
            <article id="workplace-solutions" className="spot spot-dark">{"\n              "}
              <span className="service-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{"\n                  "}
                  <rect x="3" y="4" width="8" height="17" /><rect x="13" y="10" width="8" height="11" /><path d="M6 8h2M6 12h2M6 16h2M16 14h2M16 18h2" />{"\n                "}
                </svg>{"\n              "}
              </span>{"\n              "}
              <h3>Workplace &amp; Operations</h3>{"\n              "}
              <p>Managed or self-leased office setups, IT hardware &amp; software provisioning, group insurance, expat onboarding, and vendor management etc.</p>{"\n              "}
              <small><a href="workplace-solutions.html#workplace-solutions-overview">Explore Workplace Options →</a></small>{"\n            "}
            </article>{"\n            "}
            <article id="gcc-partnerships" className="spot spot-dark">{"\n              "}
              <span className="service-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{"\n                  "}
                  <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3z" />{"\n                "}
                </svg>{"\n              "}
              </span>{"\n              "}
              <h3>GCC &amp; Partnerships</h3>{"\n              "}
              <p>Design, build and operate India capability centres aligned to your long-term model.</p>{"\n              "}
              <small><a href="gcc.html#gcc-setup-overview">Explore GCC →</a></small>{"\n            "}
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
                <h3>Seamless EOR-to-Entity Transition</h3>{"\n              "}
              </div>{"\n              "}
              <p>Launch fast via Employer of Record, then migrate your team into a wholly owned Indian subsidiary with zero contract or payroll disruption when you scale.</p>{"\n            "}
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
      <section className="engagement section-animate" id="engagement" style={{ background: "#fafbfc", paddingTop: "clamp(40px, 4vw, 64px)", paddingBottom: "clamp(40px, 4vw, 64px)" }}>{"\n        "}
        <div className="wrap">{"\n          "}
          <div className="engagement-intro">
            <div className="section-heading">{"\n            "}
              <p className="eyebrow">Why Companies Choose Jobman Global</p>{"\n            "}
              <div>{"\n              "}
                <h2 data-split="">Because managing India operations should not require managing multiple providers.</h2>{"\n              "}
                <p className="lede">Jobman Global brings market entry, people, compliance, finance and operational support under one accountable relationship—helping clients move faster, reduce coordination gaps and build a more dependable operating model.</p>{"\n            "}
              </div>{"\n          "}
            </div>
            <JobmanDeliveryDiagram resolved />
          </div>
        </div>
      </section>
      <div className="wrap">
        <hr className="engagement-divider roadmap-divider" />
      </div>
      <section className="implementation-roadmap section-animate" id="implementation-roadmap" aria-labelledby="implementation-roadmap-heading">
        <div className="wrap implementation-roadmap-layout">
          <div className="implementation-roadmap-intro">
            <p className="eyebrow">Implementation Roadmap</p>
            <h2 id="implementation-roadmap-heading">A clear path from requirement to reliable delivery.</h2>
            <p className="lede">The scope may be specialised or multi-functional. The operating rhythm stays simple.</p>
          </div>
          <ol className="implementation-roadmap-steps" role="list">
            <li>
              <span aria-hidden="true">01</span>
              <div>
                <h3>Assess</h3>
                <p>Understand your objectives, operating model, location and compliance requirements.</p>
              </div>
            </li>
            <li>
              <span aria-hidden="true">02</span>
              <div>
                <h3>Plan</h3>
                <p>Define the right services, responsibilities, timelines and commercial structure.</p>
              </div>
            </li>
            <li>
              <span aria-hidden="true">03</span>
              <div>
                <h3>Execute</h3>
                <p>Implement the solution, track delivery and adapt it as your business evolves.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <div className="wrap">
        <hr className="engagement-divider roadmap-divider" />
      </div>
      <section className="engagement section-animate" style={{ background: "#fafbfc", paddingTop: "clamp(40px, 4vw, 64px)", paddingBottom: "clamp(40px, 4vw, 64px)" }}>{"\n        "}
        <div className="wrap">{"\n          "}
          <div className="section-heading">{"\n            "}
            <p className="eyebrow">Flexible engagement models</p>{"\n            "}
            <div>{"\n              "}
              <h2 data-split="">Built around how you work</h2>{"\n              "}
              <p className="lede">Every engagement adapts to your pace and priorities — whether project-based, dedicated, hybrid, on-site, or remote.</p>{"\n            "}
            </div>{"\n          "}
          </div>{"\n"}
{"\n          "}
          <div className="engagement-grid">{"\n            "}
            <article className="spot" style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "22px", boxShadow: "0 4px 14px rgba(5,45,76,0.05)" }}><span className="engagement-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg></span><h3 style={{ color: "#052d4c", fontSize: "18px", fontWeight: "700" }}>Project-Based Engagement</h3><p style={{ color: "#334155", fontSize: "14px", lineHeight: "1.6" }}>Fixed scope, timeline, and deliverables. Ideal when you need a defined outcome without committing to an ongoing relationship — a way to move forward even while your longer-term plans are still taking shape.</p><p style={{ color: "#052d4c", fontSize: "13.5px" }}><strong style={{ color: "#052d4c" }}>Best for:</strong>{" one-off needs, pilots, or testing a function before scaling it."}</p></article>{"\n            "}
            <article className="spot" style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "22px", boxShadow: "0 4px 14px rgba(5,45,76,0.05)" }}><span className="engagement-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="7" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3 21v-1.5C3 16.5 5.7 15 9 15s6 1.5 6 4.5V21" /><path d="M15.2 15.3c2.4.2 4.3 1.6 4.3 4.2V21" /></svg></span><h3 style={{ color: "#052d4c", fontSize: "18px", fontWeight: "700" }}>Dedicated Team</h3><p style={{ color: "#334155", fontSize: "14px", lineHeight: "1.6" }}>Full-time resources assigned exclusively to your account. They learn your business, follow your SOPs, and report to you directly — functioning as an extension of your own team, not a shared vendor resource.</p><p style={{ color: "#052d4c", fontSize: "13.5px" }}><strong style={{ color: "#052d4c" }}>Best for:</strong>{" sustained workloads that need continuity and deep familiarity with your operations."}</p></article>{"\n            "}
            <article className="spot" style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "22px", boxShadow: "0 4px 14px rgba(5,45,76,0.05)" }}><span className="engagement-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18M6 7h12" /><path d="M6 7l-3 6a3 3 0 0 0 6 0l-3-6zM18 7l-3 6a3 3 0 0 0 6 0l-3-6z" /></svg></span><h3 style={{ color: "#052d4c", fontSize: "18px", fontWeight: "700" }}>Hybrid Model</h3><p style={{ color: "#334155", fontSize: "14px", lineHeight: "1.6" }}>Strategic oversight stays with you; execution is handled by our team. Combine multiple services under one shared delivery structure, keeping decision-making in-house while we carry the operational load.</p><p style={{ color: "#052d4c", fontSize: "13.5px" }}><strong style={{ color: "#052d4c" }}>Best for:</strong>{" companies that want control over direction without building out full execution capacity."}</p></article>{"\n            "}
            <article className="spot" style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "22px", boxShadow: "0 4px 14px rgba(5,45,76,0.05)" }}><span className="engagement-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="8" height="17" /><rect x="13" y="10" width="8" height="11" /><path d="M6 8h2M6 12h2M6 16h2M16 14h2M16 18h2" /></svg></span><h3 style={{ color: "#052d4c", fontSize: "18px", fontWeight: "700" }}>On-Site Support</h3><p style={{ color: "#334155", fontSize: "14px", lineHeight: "1.6" }}>Our professionals work from your premises as an embedded part of your team — fully integrated with your culture, systems, and day-to-day processes, not just your org chart.</p><p style={{ color: "#052d4c", fontSize: "13.5px" }}><strong style={{ color: "#052d4c" }}>Best for:</strong>{" functions that depend on physical presence or close, in-person collaboration."}</p></article>{"\n            "}
            <article className="spot" style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "22px", boxShadow: "0 4px 14px rgba(5,45,76,0.05)" }}><span className="engagement-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.7 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3z" /></svg></span><h3 style={{ color: "#052d4c", fontSize: "18px", fontWeight: "700" }}>Remote Delivery</h3><p style={{ color: "#334155", fontSize: "14px", lineHeight: "1.6" }}>Delivered through our in-house experts and a vetted network of specialist partners, coordinated within one structured ecosystem — full capability, without requiring anyone to be in the room.</p><p style={{ color: "#052d4c", fontSize: "13.5px" }}><strong style={{ color: "#052d4c" }}>Best for:</strong>{" functions where output matters more than location, and you want access to specialist expertise without vendor overhead."}</p></article>{"\n          "}
          </div>{"\n        "}
        </div>{"\n      "}
      </section>{"\n"}
{"\n      "}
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
            <p>Looking to migrate away from fragmented vendors or start with EOR or legal entity depends on your roadmap<br />Tell us what you are building. We will map the exact route in 45 minutes.</p>{"\n            "}
            <a className="cxo-cta-btn" href="contact.html#contact"><span className="cxo-label">Request Your India Roadmap</span>{" "}<span className="cxo-arrow" aria-hidden="true">→</span></a>{"\n          "}
          </div>{"\n        "}
        </div>{"\n      "}
      </section>{"\n"}
{"\n      "}
      <section className="client-marquee" aria-label="Clients">{"\n        "}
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
{"\n    "}
    </main>{"\n    "}
    <SiteFooter indiaEmailHref="https://jg.aryanservices.com/cdn-cgi/l/email-protection#a3cacdc5cce3c9ccc1cec2cdc4cfccc1c2cf8dc0ccce" indiaEmailCode="157c7b737a557f7a7778747b72797a7774793b767a78" />{"\n"}
{"\n    "}
    <script data-cfasync="false" src="cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js"></script><script dangerouslySetInnerHTML={{ __html: interaction }} />{"\n  "}
  <script dangerouslySetInnerHTML={{ __html: cloudflare }} /></body>{"\n"}
</html>
  );
}
