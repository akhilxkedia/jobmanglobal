export default function SiteFooter({ indiaEmailHref, indiaEmailCode, banner, disclaimer }) {
  return (
    <footer className="site-footer" id="site-footer">{banner}{"\n      "}
      <div className="footer-directory">{"\n        "}
        <div className="footer-shell footer-directory-grid cta-directory">{"\n          "}
          <section className="footer-cta-brand">{"\n            "}
            <a className="footer-logo-link" href="/" aria-label="Jobman Global home">{"\n              "}
              <img className="footer-logo-image" src="logo%20with%20tagline.png" alt="Jobman Global — Your India Business Partner" />{"\n            "}
            </a>{"\n            "}
            <p className="footer-tagline" style={{ fontSize: "13px", lineHeight: "1.55", color: "var(--on-ink-muted)", marginTop: "8px" }}>{"\n              "}
              {"Headquartered in Bengaluru with solutioning across all 28 States & 8 Union Territories and a European Liaison Desk in Basel—delivering compliant, integrated operations for global entrants and growing Indian businesses alike."}{"\n            "}
            </p>{"\n            "}
            <div className="footer-socials" aria-label="Social media">{"\n              "}
              <a href="https://www.linkedin.com/company/jobman-global/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-li"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 3.5A2.5 2.5 0 1 1 5.2 8a2.5 2.5 0 0 1 0-4.5zM3 9.5h4.4V22H3zm7.2 0h4.2v1.7h.1c.6-1.1 2-2.3 4.1-2.3 4.4 0 5.2 2.8 5.2 6.5V22h-4.4v-5.8c0-1.4 0-3.2-2.1-3.2s-2.5 1.5-2.5 3.1V22h-4.4z" /></svg></a>{"\n              "}
              <a href="https://wa.me/919741426441" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="social-wa"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.69 8.24-8.23 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" /></svg></a>{"\n              "}
              <a href="https://www.facebook.com/people/Jobman-Global/61577722705301/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-fb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4.2c-.5-.1-2.2-.2-3.4-.2C11.2 4 9.5 5.5 9.5 8.3V11H7v4h2.5v9h4.2v-9h3l.5-4h-3.5V8.7c0-.5.1-.7.3-.7z" /></svg></a>{"\n              "}
              <a href="https://www.instagram.com/jobmanglobal/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-ig"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z" /></svg></a>{"\n            "}
            </div>{"\n            "}
            <a className="footer-brief-link" href="/contact" style={{ borderTop: "1px solid var(--hair-ink)", marginTop: "6px", paddingTop: "12px" }}>Have a requirement? Send a brief →</a>{"\n          "}
          </section>{"\n"}
{"\n          "}
          <section>{"\n            "}
            <h3>Explore</h3>{"\n            "}
            <nav aria-label="Footer explore links">{"\n              "}
              <a href="/marketing-advisory">Market Entry &amp; Advisory</a>{"\n              "}
              <a href="/staffing-eor">EOR &amp; Staffing</a>{"\n              "}
              <a href="/marketing-advisory">Legal Entity Setup</a>{"\n              "}
              <a href="/talent-solutions">Talent Solutions</a>{"\n              "}
              <a href="/finance-accounting">Finance &amp; Accounting</a>{"\n              "}
              <a href="/workplace-solutions">Workplace Solutions</a>{"\n              "}
              <a href="/gcc">GCC &amp; Partnerships</a>{"\n            "}
            </nav>{"\n          "}
          </section>{"\n"}
{"\n          "}
          <section>{"\n            "}
            <h3>Company</h3>{"\n            "}
            <nav aria-label="Footer company links">{"\n              "}
              <a href="/company">About Us</a>{"\n              "}
              <a href="/company#leadership-team">Leadership</a>{"\n              "}
              <a href="/global-india">Global Desk</a>{"\n              "}
              <a href="/careers">Careers</a>{"\n              "}
              <a href="/contact">Contact</a>{"\n            "}
            </nav>{"\n          "}
          </section>{"\n"}
{"\n          "}
          <section>{"\n            "}
            <h3>Knowledge Hub</h3>{"\n            "}
            <nav aria-label="Footer FAQ links">{"\n              "}
              <a href="/resources#jobman-ecosystem">Ecosystem</a>{"\n              "}
              <a href="/resources#provider-table">EOR vs Legal Entity</a>{"\n              "}
              <a href="/resources#faq">Frequently Asked Questions</a>{"\n              "}
              <a href="/resources#india-glossary">India Business Glossary</a>{"\n              "}
              <a href="/resources#industry-insights">Industry Research</a>{"\n            "}
            <a href="/resources#growth-corridors">Global Corridors</a>{"\n            "}
            </nav>{"\n          "}
          </section>{"\n        "}
        </div>{"\n      "}
      </div>{"\n"}
{"\n      "}
      <div className="footer-coordinates-row">{"\n        "}
        <div className="footer-shell footer-coordinates-grid">{"\n          "}
          {/* Col 1: Registered Corporate Entity */}{"\n          "}
          <div className="footer-coord-col">{"\n            "}
            <div className="footer-coord-head">{"\n              "}
              <span className="footer-coord-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 7h8M8 11h8M8 15h4" /></svg>{"\n              "}
              </span>{"\n              "}
              <strong>Registered Corporate Entity</strong>{"\n            "}
            </div>{"\n            "}
            <div className="footer-coord-body">{"\n              "}
              <div className="footer-coord-name">JBMN ASSOCIATES PRIVATE LIMITED</div>{"\n              "}
              <div className="footer-coord-cin">CIN: U78100KA2024PTC188225</div>{"\n              "}
              <address className="footer-coord-addr">Bengaluru, KA, IND.</address>{"\n            "}
            </div>{"\n          "}
          </div>{"\n"}
{"\n          "}
          {/* Col 2: India Delivery & Operations */}{"\n          "}
          <div className="footer-coord-col">{"\n            "}
            <div className="footer-coord-head">{"\n              "}
              <span className="footer-coord-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>{"\n              "}
              </span>{"\n              "}
              <strong>Indian Desk</strong>{"\n            "}
            </div>{"\n            "}
            <div className="footer-coord-body">{"\n              "}
              <div className="footer-coord-contact">{"\n                "}
                <span className="footer-coord-line"><a className="footer-coord-wa" href="https://wa.me/919741426441" target="_blank" rel="noopener noreferrer" aria-label="Chat with Indian Desk on WhatsApp" title="Chat on WhatsApp" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "22px", height: "22px", margin: "0", borderRadius: "50%", background: "#25d366", color: "#fff", verticalAlign: "middle" }}><svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true" style={{ width: "13px", height: "13px", display: "block" }}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.2-.1-1-.4-2-1.2-.7-.7-1.2-1.5-1.4-1.7-.1-.2 0-.4.1-.5l.4-.4.2-.4c.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.2.7 3 .6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3z" /></svg></a><a href="tel:+919741426441">+91 97414 26441</a></span><span className="footer-coord-line"><svg className="footer-coord-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg><a href={indiaEmailHref}><span className="__cf_email__" data-cfemail={indiaEmailCode}>[email protected]</span></a></span>{"\n              "}
              </div>{"\n            "}
            </div>{"\n          "}
          </div>{"\n"}
{"\n          "}
          {/* Col 3: Global Desk */}{"\n          "}
          <div className="footer-coord-col">{"\n            "}
            <div className="footer-coord-head">{"\n              "}
              <span className="footer-coord-icon" aria-hidden="true">{"\n                "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>{"\n              "}
              </span>{"\n              "}
              <strong>Global Desk</strong>{"\n            "}
            </div>{"\n            "}
            <div className="footer-coord-body">{"\n              "}
              <div className="footer-coord-contact">{"\n                "}
                <span className="footer-coord-line"><svg className="footer-coord-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg><a href="tel:+41797925200">+41 79 792 52 00</a></span><span className="footer-coord-line"><svg className="footer-coord-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg><a href="mailto:info.europe@jobmanglobal.com">info.europe@jobmanglobal.com</a></span>{"\n              "}
              </div>{"\n            "}
            </div>{"\n          "}
          </div>{"\n        "}
        </div>{"\n      "}
      </div>{"\n"}
{"\n"}
{disclaimer}{"      "}<div className="footer-shell footer-legal">{"\n        "}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", width: "100%" }}>{"\n          "}
          <span>© 2026 Jobman Global. All rights reserved.</span>{"\n          "}
          <nav className="footer-legal-links" aria-label="Legal links">{"\n            "}
            <a href="/contact#privacy">Privacy Policy</a>{"\n            "}
            <a href="/contact#terms">Terms &amp; Conditions</a>{"\n            "}
            <a href="https://www.linkedin.com/company/jobman-global/" target="_blank" rel="noopener noreferrer">LinkedIn</a>{"\n          "}
          </nav>{"\n        "}
        </div>{"\n      "}
      </div>{"\n    "}
      <a className="wa-float" href="https://wa.me/919741426441" target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp at +91 97414 26441" title="Message us on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.69 8.24-8.23 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" /></svg></a>{"\n    "}
    </footer>
  );
}
