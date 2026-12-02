import { Fragment, type ReactNode } from 'react';
import { Header } from './components/Header';
import { PilotForm } from './components/PilotForm';
import {
  EXAMPLE_ARRIVAL_EVENTS,
  FAQ_ITEMS,
  NAV_LINKS,
  PLATFORM_FEATURES,
  TIMELINE_STAGES,
} from './data/content';
import { PRICING_DATA } from './data/pricing';
import { useScrollReveal } from './hooks/useScrollReveal';

const CURRENT_YEAR = new Date().getFullYear();

const ROADMAP_PHASES = [
  {
    phase: 'Initial build',
    detail:
      'Intake, case workflow, rules-based readiness and concierge support.',
  },
  {
    phase: 'Employer layer',
    detail: 'Dashboard, Bridge exports, Safe-Home checks and cost ledger.',
  },
  {
    phase: 'Year 2',
    detail: 'Multilingual AI triage and software integrations.',
  },
  {
    phase: 'Year 3',
    detail: 'Predictive start-risk models.',
  },
] as const;

function RevealBlock({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal-block ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

export function App() {
  const prominentFeatures = PLATFORM_FEATURES.filter((f) => f.prominent);
  const supportingFeatures = PLATFORM_FEATURES.filter((f) => !f.prominent);

  return (
    <div className="page-shell">
      <a href="#home" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main>
        {/* SECTION 1 — HOME */}
        <section id="home" className="section section-hero">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow hero-stagger hero-stagger-1">
                UK Employer Arrival &amp; Settlement
              </p>
              <h1 className="hero-headline hero-stagger hero-stagger-2">
                Help your next hire arrive ready for their first day.
              </h1>
              <p className="hero-copy hero-stagger hero-stagger-3">
                Swayyam gives UK employers one named case manager to coordinate
                a sponsored or relocating employee’s move. From pre-arrival
                preparation to settling into a new home, each milestone helps HR
                keep a clear record of what happened and when.
              </p>
              <div className="hero-actions hero-stagger hero-stagger-4">
                <a href="#request-a-pilot" className="btn btn-primary">
                  Request a Pilot
                </a>
                <a href="#how-it-works" className="btn btn-secondary">
                  See How It Works
                </a>
              </div>
            </div>

            <aside
              className="hero-visual hero-stagger hero-stagger-4"
              aria-labelledby="example-record-title"
            >
              <div className="record-card">
                <div className="record-card-header">
                  <h2 id="example-record-title" className="record-card-title">
                    Example arrival record
                  </h2>
                  <span className="badge-illustrative">
                    Illustrative example
                  </span>
                </div>
                <p className="record-card-sub">
                  Employer-owned milestone log · Sponsored hire
                </p>
                <ol className="record-timeline">
                  {EXAMPLE_ARRIVAL_EVENTS.map((item) => (
                    <li key={item.event} className="record-event">
                      <span className="record-dot" aria-hidden="true" />
                      <div className="record-event-body">
                        <div className="record-event-top">
                          <span className="record-event-name">
                            {item.event}
                          </span>
                          <span className="record-event-date">
                            {item.dateLabel}
                          </span>
                        </div>
                        <p className="record-event-note">{item.recordNote}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="record-footer-pill" aria-hidden="true">
                <span className="pill-dot" />
                <span>Named case manager · Time-stamped HR evidence</span>
              </div>
            </aside>
          </div>
        </section>

        {/* SECTION 2 — ABOUT */}
        <section id="about" className="section section-tinted">
          <div className="container">
            <RevealBlock>
              <div className="about-intro-split">
                <div>
                  <p className="eyebrow">About Swayyam</p>
                  <h2 className="section-heading">
                    One case manager for the move. A clear record for HR.
                  </h2>
                </div>
                <div className="about-problem-callout">
                  <h3 className="card-heading">
                    Why moves stall before Day One
                  </h3>
                  <p>
                    A new hire may need a working UK SIM and access to their
                    UKVI account before they can share evidence with a landlord.
                    A delay securing housing can affect the daily commute and
                    push back the planned first shift. Meanwhile, HR needs to
                    know when the worker arrived, where they can be contacted
                    and when they actually started.
                  </p>
                </div>
              </div>

              <div className="about-bento">
                <article className="about-card about-card-wide">
                  <span className="bento-tag">Single point of contact</span>
                  <h3 className="card-heading">
                    Employer-paid coordination across a vetted provider network
                  </h3>
                  <p>
                    Swayyam works with a vetted provider network to coordinate
                    accommodation, banking, SIM setup, GP registration, local
                    transport, orientation and, where the package includes it,
                    family settlement. The employer buys the service; the worker
                    is never charged a Swayyam service fee and has one
                    accountable point of contact throughout.
                  </p>
                </article>

                <article className="about-card">
                  <span className="bento-tag">Target employers</span>
                  <h3 className="card-heading">Built for UK SMEs</h3>
                  <p>
                    Designed for HR leads, founders and operations directors at
                    UK SMEs without a dedicated mobility team—whether organising
                    an individual move, a family relocation or several hires
                    arriving together.
                  </p>
                </article>

                <article className="about-card">
                  <span className="bento-tag">Launch plan</span>
                  <h3 className="card-heading">Phased launch geography</h3>
                  <p>
                    London and Leicester are the planned Year 1 launch cities,
                    with Birmingham and Manchester planned for Year 2 expansion.
                    Nationwide delivery is not yet available.
                  </p>
                  <div className="city-pills" aria-label="Planned launch cities">
                    <span className="city-pill city-pill-y1">
                      Year 1: London &amp; Leicester
                    </span>
                    <span className="city-pill">
                      Year 2: Birmingham &amp; Manchester
                    </span>
                  </div>
                </article>
              </div>
            </RevealBlock>
          </div>
        </section>

        {/* SECTION 3 — PLATFORM */}
        <section id="platform" className="section">
          <div className="container">
            <RevealBlock>
              <div className="section-header">
                <p className="eyebrow">Planned Platform</p>
                <h2 className="section-heading">
                  How an arrival becomes an employer record
                </h2>
                <p className="section-lead">
                  When a worker moves from temporary accommodation to a
                  permanent home, the Sponsor-Duty Bridge records the change with
                  a timestamp so HR can maintain the address history.
                </p>
              </div>

              <div className="features-prominent-grid">
                {prominentFeatures.map((feature) => (
                  <article
                    key={feature.number}
                    className="feature-card-prominent"
                  >
                    <div className="feature-meta">
                      <span className="feature-num">{feature.number}</span>
                      <span className="feature-pill">Core capability</span>
                    </div>
                    <h3 className="feature-title">{feature.title}</h3>
                    {feature.chain && (
                      <div
                        className="dependency-chain"
                        aria-label="Task dependency sequence"
                      >
                        {feature.chain.map((step, index) => (
                          <Fragment key={step}>
                            <span className="chain-step">{step}</span>
                            {index < feature.chain!.length - 1 && (
                              <span className="chain-arrow" aria-hidden="true">
                                →
                              </span>
                            )}
                          </Fragment>
                        ))}
                      </div>
                    )}
                    <p className="feature-desc">{feature.description}</p>
                  </article>
                ))}
              </div>

              <div className="features-supporting-grid">
                {supportingFeatures.map((feature) => (
                  <article
                    key={feature.number}
                    className="feature-card-supporting"
                  >
                    <span className="feature-num">{feature.number}</span>
                    <h3 className="feature-title-sm">{feature.title}</h3>
                    <p className="feature-desc-sm">{feature.description}</p>
                  </article>
                ))}
              </div>

              <aside
                className="roadmap-panel"
                aria-label="Planned release roadmap"
              >
                <div className="roadmap-header">
                  <h3 className="roadmap-title">Planned release roadmap</h3>
                </div>
                <div className="roadmap-steps">
                  {ROADMAP_PHASES.map((item) => (
                    <div key={item.phase} className="roadmap-step">
                      <span className="roadmap-phase">{item.phase}</span>
                      <p className="roadmap-detail">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </aside>
            </RevealBlock>
          </div>
        </section>

        {/* SECTION 4 — HOW IT WORKS */}
        <section id="how-it-works" className="section section-tinted">
          <div className="container">
            <RevealBlock>
              <div className="section-header">
                <p className="eyebrow">How It Works</p>
                <h2 className="section-heading">
                  From the employer’s first instruction to the closing evidence
                  pack
                </h2>
              </div>

              <ol className="journey-timeline">
                {TIMELINE_STAGES.map((stage) => (
                  <li key={stage.step} className="journey-stage">
                    <div className="journey-marker" aria-hidden="true">
                      <span className="journey-dot" />
                    </div>
                    <div className="journey-content">
                      <div className="journey-meta">
                        <span className="journey-step">Stage {stage.step}</span>
                        <span className="journey-timing">{stage.timing}</span>
                      </div>
                      <h3 className="journey-title">{stage.title}</h3>
                      <p className="journey-desc">{stage.description}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="timeline-bridge-note">
                The Sponsor-Duty Bridge captures relevant events throughout the
                journey.
              </p>
            </RevealBlock>
          </div>
        </section>

        {/* SECTION 5 — MARKET & PRICING */}
        <section id="market-pricing" className="section">
          <div className="container">
            <RevealBlock>
              <div className="market-context">
                <p className="eyebrow">Market &amp; Launch Context</p>
                <p className="market-estimate">
                  <span className="estimate-label">Planning estimate:</span>{' '}
                  Swayyam’s business plan estimates around 50,000 overseas
                  arrivals a year in its target SME market, based on 20,000
                  employers averaging 2.5 arrivals each. Year 1 launch focuses
                  on employers hiring into London and Leicester.
                </p>
              </div>

              <div className="pricing-header">
                <h2 className="section-heading">Employer pricing</h2>
                <p className="pricing-vat-line">{PRICING_DATA.vatStatement}</p>
              </div>

              <div className="pricing-grid">
                {PRICING_DATA.packages.map((pkg) => (
                  <article
                    key={pkg.id}
                    className={
                      pkg.badge
                        ? 'pricing-card pricing-card-core'
                        : 'pricing-card'
                    }
                  >
                    <div className="pricing-card-top">
                      <div className="pricing-name-row">
                        <h3 className="pricing-name">{pkg.name}</h3>
                        {pkg.badge && (
                          <span className="core-badge">{pkg.badge}</span>
                        )}
                      </div>
                      <p className="pricing-price">
                        <span className="price-amount">
                          {pkg.priceFormatted}
                        </span>{' '}
                        <span className="price-unit">{pkg.billingUnit}</span>
                      </p>
                      <p className="pricing-summary">{pkg.summary}</p>
                    </div>

                    <ul className="pricing-inclusions">
                      {pkg.inclusions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div
                className="commercial-terms"
                aria-label="Additional commercial terms"
              >
                <div className="term-item">
                  <h3 className="term-title">
                    {PRICING_DATA.cohortDiscount.title}
                  </h3>
                  <p className="term-desc">
                    {PRICING_DATA.cohortDiscount.description}
                  </p>
                </div>

                <div className="term-item">
                  <h3 className="term-title">
                    {PRICING_DATA.optionalPlatform.title}
                  </h3>
                  <p className="term-desc">
                    {PRICING_DATA.optionalPlatform.description}
                  </p>
                </div>

                <div className="term-item">
                  <h3 className="term-title">
                    {PRICING_DATA.passThrough.title}
                  </h3>
                  <p className="term-desc">
                    {PRICING_DATA.passThrough.description}
                  </p>
                </div>
              </div>

              <PilotForm />
            </RevealBlock>
          </div>
        </section>

        {/* SECTION 6 — FAQ */}
        <section id="faq" className="section section-tinted">
          <div className="container faq-container">
            <RevealBlock>
              <div className="section-header">
                <p className="eyebrow">FAQ</p>
                <h2 className="section-heading">Frequently asked questions</h2>
              </div>

              <div className="faq-list">
                {FAQ_ITEMS.map((item) => (
                  <details key={item.question} className="faq-item">
                    <summary className="faq-question">{item.question}</summary>
                    <div className="faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </RevealBlock>
          </div>
        </section>
      </main>

      {/* SECTION 7 — FOOTER */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a href="#home" className="wordmark wordmark-footer">
              <span className="wordmark-text">Swayyam</span>
            </a>
            <p className="footer-tagline">
              Employer-paid arrival and settlement support for UK SMEs
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <ul className="footer-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#request-a-pilot"
                  className="footer-link footer-link-cta"
                >
                  Request a Pilot
                </a>
              </li>
            </ul>
          </nav>

          <p className="footer-copyright">
            © {CURRENT_YEAR} Swayyam. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
