import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: JointFinancialSolution,
})

function JointFinancialSolution() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="nav">
        <a href="#" className="nav-brand">
          Joint Financial Solution
          <span>Addis Ababa, Ethiopia</span>
        </a>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#vision">Vision</a></li>
        </ul>
        <a href="#contact" className="nav-cta">Consult Us</a>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg-pattern" />
        <div className="hero-left">
          <p className="hero-eyebrow animate-fade-up">
            Premier Financial Consulting
          </p>
          <h1 className="hero-title animate-fade-up delay-100">
            Strategic<br />
            <em>Financial</em><br />
            Excellence
          </h1>
          <p className="hero-desc animate-fade-up delay-200">
            Bridging complex financial data with strategic execution — delivering
            regulatory compliance, corporate advisory, and transformative business
            education across Ethiopia.
          </p>
          <div className="hero-actions animate-fade-up delay-300">
            <a href="#services" className="btn-primary">Explore Services</a>
            <a href="#about" className="btn-ghost">
              Our Story
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-visual">
            <div className="hero-visual-inner animate-fade-in delay-400">
              <div className="hero-circle-outer">
                <div className="hero-circle-mid">
                  <div className="hero-circle-inner">
                    <span className="hero-emblem">JFS</span>
                    <span className="hero-emblem-sub">Est. Addis Ababa</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stat-row animate-fade-up delay-500">
          <div>
            <div className="hero-stat-value">4</div>
            <div className="hero-stat-label">Core Service Pillars</div>
          </div>
          <div>
            <div className="hero-stat-value">IFRS</div>
            <div className="hero-stat-label">Compliant Standards</div>
          </div>
          <div>
            <div className="hero-stat-value">ESX</div>
            <div className="hero-stat-label">Exchange Specialists</div>
          </div>
        </div>

        <div className="hero-location animate-fade-in delay-600">
          Addis Ababa — Ethiopia
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about">
        <div>
          <p className="section-label animate-fade-up">Executive Summary</p>
          <h2 className="about-heading animate-fade-up delay-100">
            Where Financial<br />
            <em>Clarity</em> Meets<br />
            Strategy
          </h2>
          <div className="about-divider" />
        </div>
        <div className="about-body animate-fade-up delay-200">
          <p>
            Joint Financial Solution is a <strong>premier financial consulting and professional
            training firm</strong> based in Addis Ababa, Ethiopia. We specialize in high-impact
            financial strategies, regulatory tax compliance, and business development solutions
            tailored to the evolving Ethiopian economic landscape.
          </p>
          <p>
            Our dual mission focuses on equipping corporate clients with robust financial
            clarity while <strong>empowering the next generation of business professionals</strong>{' '}
            through practical, high-caliber financial education.
          </p>
          <p>
            At Joint Financial Solution, we bridge the gap between complex financial data and
            strategic execution — driving <strong>sustainable, measurable business growth</strong>{' '}
            across enterprises and individuals alike.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="services">
        <div className="services-header">
          <div>
            <p className="section-label">
              <span style={{ color: 'rgba(201,146,58,0.6)' }}>—</span> Our Services
            </p>
            <h2 className="services-title">
              Four Pillars of<br />
              <em>Financial</em> Mastery
            </h2>
          </div>
          <p className="services-intro">
            From bankable business plans to IFRS-compliant statements and Ethiopian tax
            law — each service is engineered for measurable corporate impact.
          </p>
        </div>
        <div className="services-grid">
          {/* Service 1 */}
          <div className="service-card animate-fade-up">
            <div className="service-num">01</div>
            <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
            </svg>
            <h3 className="service-name">Strategic Business Advisory</h3>
            <p className="service-desc">
              We transform entrepreneurial visions into bankable, actionable corporate
              strategies — handling end-to-end documentation required for financing,
              joint ventures, and investment clearance.
            </p>
            <div className="service-tags">
              <span className="service-tag">Comprehensive Feasibility Studies</span>
              <span className="service-tag">Investor-Ready Business Plans</span>
              <span className="service-tag">Joint Venture Documentation</span>
            </div>
          </div>

          {/* Service 2 */}
          <div className="service-card animate-fade-up delay-100">
            <div className="service-num">02</div>
            <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <h3 className="service-name">Corporate Financial Engineering</h3>
            <p className="service-desc">
              Absolute transparency over your financial health — ensuring precision,
              IFRS compliance, and strategic foresight in every report and analysis
              we deliver.
            </p>
            <div className="service-tags">
              <span className="service-tag">IFRS-Compliant Financial Statements</span>
              <span className="service-tag">Liquidity & Profitability Analysis</span>
              <span className="service-tag">Cash Flow Engineering</span>
            </div>
          </div>

          {/* Service 3 */}
          <div className="service-card animate-fade-up delay-200">
            <div className="service-num">03</div>
            <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
            <h3 className="service-name">Ethiopian Tax Compliance</h3>
            <p className="service-desc">
              Navigating the regulatory framework of the Ethiopian Ministry of Revenues
              requires specialized expertise. We protect your business from compliance
              risks while optimizing your tax position.
            </p>
            <div className="service-tags">
              <span className="service-tag">Corporate Income Tax & VAT Consulting</span>
              <span className="service-tag">ToT & Employment Tax Advisory</span>
              <span className="service-tag">Audit Preparation & Tax Planning</span>
            </div>
          </div>

          {/* Service 4 */}
          <div className="service-card animate-fade-up delay-300">
            <div className="service-num">04</div>
            <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
            </svg>
            <h3 className="service-name">Financial & Business Education</h3>
            <p className="service-desc">
              Financial literacy is the cornerstone of economic empowerment. We design
              and deliver top-tier educational programs for accounting professionals,
              students, and entrepreneurs.
            </p>
            <div className="service-tags">
              <span className="service-tag">Foundational to Senior Accounting Modules</span>
              <span className="service-tag">Ethiopian Securities Exchange (ESX) Tracks</span>
              <span className="service-tag">Corporate Tax Law Education</span>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why" className="why">
        <div className="why-inner">
          <div>
            <p className="section-label animate-fade-up">Why Choose Us</p>
            <h2 className="why-heading animate-fade-up delay-100">
              Built on<br />
              <em>Expertise</em>,<br />
              Driven by Impact
            </h2>
            <p className="why-sub animate-fade-up delay-200">
              We don't just generate reports — we translate financial data into
              competitive advantages, treating every client as a strategic partner
              in their growth journey.
            </p>
          </div>
          <div className="why-pillars animate-fade-up delay-200">
            <div className="pillar">
              <span className="pillar-num">I</span>
              <div>
                <div className="pillar-name">Local Expertise, Global Standards</div>
                <p className="pillar-text">
                  Deep operational knowledge of the Ethiopian market combined with
                  rigorous international financial practices — including IFRS alignment
                  and global investment standards.
                </p>
              </div>
            </div>
            <div className="pillar">
              <span className="pillar-num">II</span>
              <div>
                <div className="pillar-name">Data-Driven Strategy</div>
                <p className="pillar-text">
                  We transform raw financial data into clear, actionable strategic
                  insights — helping leadership make decisions with confidence and
                  precision.
                </p>
              </div>
            </div>
            <div className="pillar">
              <span className="pillar-num">III</span>
              <div>
                <div className="pillar-name">Commitment to Measurable Impact</div>
                <p className="pillar-text">
                  Every engagement is designed to produce institutional capacity building
                  and measurable growth — not just compliance tick-boxes or generic advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section id="vision" className="vision">
        <div className="vm-card animate-fade-up">
          <p className="vm-card-label">Our Vision</p>
          <blockquote className="vm-quote">
            To be the leading catalyst for financial excellence and business
            transformation in Ethiopia — recognized for nurturing elite financial
            talent and driving corporate success.
          </blockquote>
        </div>
        <div className="vm-card animate-fade-up delay-200">
          <p className="vm-card-label">Our Mission</p>
          <blockquote className="vm-quote">
            To deliver precise financial analysis, reliable strategic consulting,
            and transformative business education that enables enterprises and
            individuals to thrive in a dynamic economy.
          </blockquote>
        </div>
      </section>

      {/* EDUCATION HIGHLIGHT */}
      <section id="education" className="edu">
        <div className="edu-content animate-fade-up">
          <p className="section-label">Education Programs</p>
          <h2 className="edu-heading">
            Building<br />
            <em>Financial Talent</em><br />
            for Ethiopia
          </h2>
          <p className="edu-desc">
            Our structured learning tracks cover everything from accounting fundamentals
            to advanced corporate tax law and the emerging Ethiopian Securities Exchange —
            empowering professionals at every stage of their career.
          </p>
          <div className="edu-tracks">
            <div className="edu-track">
              <div className="edu-track-dot" />
              <span className="edu-track-text">Foundational to Senior-Level Accounting Principles</span>
            </div>
            <div className="edu-track">
              <div className="edu-track-dot" />
              <span className="edu-track-text">Ethiopian Financial System & Regulatory Framework</span>
            </div>
            <div className="edu-track">
              <div className="edu-track-dot" />
              <span className="edu-track-text">Corporate Tax Law & Ministry of Revenues Compliance</span>
            </div>
            <div className="edu-track">
              <div className="edu-track-dot" />
              <span className="edu-track-text">Ethiopian Securities Exchange (ESX) Specialist Track</span>
            </div>
          </div>
        </div>
        <div className="edu-visual animate-fade-up delay-200">
          <div className="edu-badge-stack">
            <div className="edu-badge">
              <span className="edu-badge-name">Accounting Fundamentals</span>
              <span className="edu-badge-level">Foundation</span>
            </div>
            <div className="edu-badge">
              <span className="edu-badge-name">Financial Analysis</span>
              <span className="edu-badge-level">Intermediate</span>
            </div>
            <div className="edu-badge">
              <span className="edu-badge-name">Corporate Tax Law</span>
              <span className="edu-badge-level">Advanced</span>
            </div>
            <div className="edu-badge">
              <span className="edu-badge-name">ESX Securities</span>
              <span className="edu-badge-level">Specialist</span>
            </div>
            <div className="edu-badge">
              <span className="edu-badge-name">Strategic CFO Track</span>
              <span className="edu-badge-level">Senior</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="footer">
        <div className="footer-top">
          <div>
            <div className="footer-brand-name">Joint Financial Solution</div>
            <div className="footer-brand-sub">Addis Ababa, Ethiopia</div>
            <p className="footer-brand-desc">
              Premier financial consulting, corporate advisory, and professional
              education — engineered for the Ethiopian market with global standards.
            </p>
          </div>
          <div>
            <div className="footer-col-title">Services</div>
            <ul className="footer-links">
              <li><a href="#services">Strategic Advisory</a></li>
              <li><a href="#services">Financial Engineering</a></li>
              <li><a href="#services">Tax Compliance</a></li>
              <li><a href="#services">Business Education</a></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Company</div>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#vision">Vision & Mission</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">
            &copy; {new Date().getFullYear()} Joint Financial Solution. All rights reserved.
          </span>
          <span className="footer-location">Addis Ababa — Ethiopia</span>
        </div>
      </footer>
    </>
  )
}
