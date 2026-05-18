import React from "react";
import {
  heroData,
  dashboardData,
  placementRows,
  philosophyData,
  whyReasons,
  frameworkRows,
  roadmapSteps,
  engagements,
  papData,
  testimonials,
  qualityCards,
  partnerTiers,
  collegeNetworkRows,
  kaData,
  ctaData,
  footerData,
} from "./data";

const renderTextSegments = (segments) =>
  segments.map((segment, index) =>
    segment.bold ? (
      <strong key={index} style={segment.style ?? {}}>
        {segment.text}
      </strong>
    ) : (
      <span key={index} style={segment.style ?? {}}>{segment.text}</span>
    )
  );

export default function App() {
  return (
    <>
      <div className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">{heroData.eyebrow}</span>
          <h1>
            {heroData.title[0]}
            <br />
            <span className="accent">{heroData.title[1]}</span>
            {heroData.title[2]}
          </h1>
          <p className="hero-sub">{heroData.subtitle}</p>

          <div className="hero-brands">
            {heroData.brands.map((brand) => (
              <div key={brand.name} className={`brand-pill ${brand.className}`}>
                <span className="dot" />
                {brand.name}
              </div>
            ))}
          </div>
        </div>

        <div className="hero-batch">{heroData.batch}</div>
      </div>

      <div className="page">
        <section className="dashboard">
          <h2 className="dashboard-title">
            {dashboardData.heading}
            <span className="accent">{dashboardData.headingAccent}</span>
          </h2>
          <p className="dashboard-sub">{dashboardData.subtitle}</p>

          <div className="dashboard-grid">
            {dashboardData.stats.map((stat) => (
              <div key={stat.label} className={`stat-card ${stat.className}`}>
                <div className="stat-num">{stat.value}</div>
                <div className="stat-lbl">{stat.label}</div>
                <div className="stat-sub">{stat.note}</div>
              </div>
            ))}
          </div>

          <div className="dashboard-grid">
            {dashboardData.secondaryStats.map((stat) => (
              <div key={stat.label} className={`stat-card ${stat.className}`}>
                <div className="stat-num">{stat.value}</div>
                <div className="stat-lbl">{stat.label}</div>
                <div className="stat-sub">{stat.note}</div>
              </div>
            ))}
          </div>

          <div className="placement-table-wrapper">
            <div className="placement-table-title">{dashboardData.tableHeading}</div>
            <table className="placement-table">
              <thead>
                <tr>
                  {dashboardData.tableHeaders.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {placementRows.map((row) => (
                  <tr key={row.engagement}>
                    <td>
                      <strong>{row.engagement}</strong>
                    </td>
                    <td>{row.eligible}</td>
                    <td>{row.rate}</td>
                    <td>{row.avgCtc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="philosophy">
          <div className="philosophy-text">{philosophyData.quote}</div>
          <div className="philosophy-attribution">{philosophyData.attribution}</div>
        </section>

        <section className="why-section">
          <p className="section-eyebrow">{whyReasons.eyebrow}</p>
          <h2 className="section-title">
            {whyReasons.heading}
            <span className="accent">{whyReasons.headingAccent}</span>
          </h2>
          <p className="section-intro">{whyReasons.intro}</p>

          <div className="why-grid">
            {whyReasons.items.map((item) => (
              <div key={item.title} className={`why-card ${item.className}`}>
                <span className="why-icon">{item.icon}</span>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-body">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="framework slide-section">
          <p className="section-eyebrow">{frameworkRows.eyebrow}</p>
          <h2 className="section-title">
            {frameworkRows.heading}
            <span className="accent">{frameworkRows.headingAccent}</span>
          </h2>
          <p className="section-intro">{frameworkRows.intro}</p>

          <table className="overview-table">
            <thead>
              <tr>
                {frameworkRows.tableHeaders.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {frameworkRows.rows.map((row) => (
                <tr key={row.number}>
                  <td>
                    <span className="eng-num">{row.number}</span>
                  </td>
                  <td className="eng-name-cell" style={{ color: row.nameColor }}>
                    {row.name}
                  </td>
                  <td>
                    <span className="badge" style={row.badgeStyle}>
                      {row.badge}
                    </span>
                  </td>
                  <td>{row.target}</td>
                  <td>{row.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="roadmap-section">
          <h3 className="roadmap-title">{roadmapSteps.heading}</h3>
          <p className="roadmap-sub">{roadmapSteps.subtitle}</p>
          <div className="roadmap-grid">
            {roadmapSteps.steps.map((step) => (
              <div key={step.stage} className={`roadmap-step ${step.className}`}>
                <div className="roadmap-stage">{step.stage}</div>
                <div className="roadmap-yr">{step.period}</div>
                <div className="roadmap-eng">{step.engagement}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="ornate-divider">
          <div className="line" />
          <div className="dot" />
          <div className="line" />
        </div>

        {engagements.map((engagement) => (
          <section key={engagement.code} className={`eng-block slide-section ${engagement.className}`}>
            <div className={`eng-header ${engagement.className}`}>
              <div className="eng-meta">
                <span className="eng-code">{engagement.code}</span>
                <span className="eng-num-big">{engagement.number}</span>
              </div>
              <h3 className="eng-name">
                {engagement.name} <span className="em">— {engagement.subTitle}</span>
              </h3>
              <p className="eng-tagline">{engagement.tagline}</p>
            </div>
            <div className="eng-meta-strip">
              <div className="meta-item">
                <span className="lbl">Ideal For</span>
                <span className="val">{engagement.idealFor}</span>
              </div>
              <div className="meta-item">
                <span className="lbl">Duration</span>
                <span className="val">{engagement.duration}</span>
              </div>
            </div>
            <div className="eng-body">
              <p className="eng-description">{engagement.description}</p>
              <div className="eng-components">
                <div className="eng-components-title">Program Components</div>
                <ul>
                  {engagement.components.map((component) => (
                    <li key={component}>{component}</li>
                  ))}
                </ul>
              </div>
              <div className="eng-benefits">
                <div className="ben-col college">
                  <div className="ben-title">Strategic Value · College</div>
                  <ul className="ben-list">
                    {engagement.collegeBenefits.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="ben-col student">
                  <div className="ben-title">Career Outcomes · Students</div>
                  <ul className="ben-list">
                    {engagement.studentBenefits.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className={`eng-type-badge ${engagement.badgeClass}`}>{engagement.typeLabel}</div>
            {engagement.pricing && (
              <div className="eng-pricing">
                <span className="eng-pricing-label">{engagement.pricing.label}</span>
                <span className="eng-pricing-value">{engagement.pricing.value}</span>
              </div>
            )}
            {engagement.logistics && (
              <div className="eng-logistics">
                <div>
                  <span className="lgx-label">{engagement.logistics.label}</span>
                  <span className="lgx-value">{engagement.logistics.value}</span>
                </div>
              </div>
            )}
          </section>
        ))}

        <div className="ornate-divider">
          <div className="line" />
          <div className="dot" />
          <div className="line" />
        </div>

        <section className="pap-section">
          <p className="section-eyebrow" style={{ color: papData.eyebrowColor }}>
            {papData.eyebrow}
          </p>
          <h2 className="pap-title">{papData.title}</h2>
          <p className="pap-sub">{papData.subtitle}</p>

          <div className="pap-formula">
            <div className="pap-formula-title">{papData.formulaTitle}</div>
            <div className="pap-formula-text">
              {renderTextSegments(papData.formulaSegments)}
            </div>
          </div>

          <div className="pap-bands">
            {papData.bands.map((band) => (
              <div key={band.range} className="pap-band">
                <div className="ctc">{band.range}</div>
                <div className="fee">{band.fee}</div>
                <div className="fee-divider">— or —</div>
                <div className="fee-alt">{band.alt}</div>
                <div className="fee-divider">— or —</div>
                <div className="fee-alt">{band.alt}</div>
                <div className="fee-sub">{band.note}</div>
              </div>
            ))}
          </div>

          <div className="pap-stipend-note">
            <p>{renderTextSegments(papData.stipendNote)}</p>
          </div>
        </section>

        <section className="testimonials-section">
          <p className="section-eyebrow">{testimonials.eyebrow}</p>
          <h2 className="section-title">
            {testimonials.heading}
            <span className="accent">{testimonials.headingAccent}</span>
          </h2>
          <p className="section-intro">{testimonials.intro}</p>

          <div className="test-grid">
            {testimonials.items.map((item) => (
              <div key={item.name} className={`test-card ${item.className}`}>
                <p className="test-quote">{item.quote}</p>
                <div className="test-author">
                  <div className="test-avatar">{item.avatar}</div>
                  <div className="test-info">
                    <div className="test-name">{item.name}</div>
                    <div className="test-role">
                      {item.role}
                      <br />
                      <span className="badge-small">{item.badge}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="quality-section">
          <p className="section-eyebrow">{qualityCards.eyebrow}</p>
          <h2 className="section-title">
            {qualityCards.heading}
            <span className="accent">{qualityCards.headingAccent}</span>
          </h2>
          <p className="section-intro">{qualityCards.intro}</p>

          <div className="quality-grid">
            {qualityCards.items.map((item) => (
              <div key={item.title} className={`quality-card ${item.className}`}>
                <h3 className="q-title">
                  <span className="q-icon">{item.icon}</span>
                  {item.title}
                </h3>
                <p className="q-body">{renderTextSegments(item.body)}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="ornate-divider">
          <div className="line" />
          <div className="dot" />
          <div className="line" />
        </div>

        <section>
          <p className="section-eyebrow">{partnerTiers.eyebrow}</p>
          <h2 className="section-title">
            {partnerTiers.heading}
            <span className="accent">{partnerTiers.headingAccent}</span>
          </h2>
          <p className="section-intro">{partnerTiers.intro}</p>

          {partnerTiers.tiers.map((tier) => (
            <div key={tier.title} className="partner-tier">
              <div className={`partner-head ${tier.className}`}>
                <span>{tier.title}</span>
                <span className="count">{tier.count}</span>
              </div>
              <div className="partner-list">
                {tier.partners.map((partner) => (
                  <span key={partner} className="partner-chip">{partner}</span>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section>
          <p className="section-eyebrow">{collegeNetworkRows.eyebrow}</p>
          <h2 className="section-title">
            {collegeNetworkRows.heading}
            <span className="accent">{collegeNetworkRows.headingAccent}</span>
          </h2>
          <p className="section-intro">{collegeNetworkRows.intro}</p>

          <div className="college-network">
            <div className="cn-list">
              {collegeNetworkRows.rows.map((row) => (
                <div
                  key={row.state}
                  className="cn-row"
                  style={{ borderColor: row.borderColor }}
                >
                  <div className="cn-state-name">{row.state}</div>
                  <div className="cn-cities-text">{row.cities}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ka-section">
          <div className="ka-header">
            <h3 className="ka-title">
              {kaData.title}
              <span className="accent">{kaData.accent}</span>
            </h3>
            <span className="ka-stat">{kaData.stat}</span>
          </div>
          <div className="ka-grid">
            {kaData.cities.map((city) => (
              <div key={city.name} className="ka-city">
                <div className="ka-c-count">{city.count}</div>
                <div className="ka-c-name">{city.name}</div>
                <div className="ka-c-desc">{city.description}</div>
              </div>
            ))}
          </div>
          <p className="cn-note" style={{ color: kaData.noteColor }}>
            {kaData.note}
          </p>
        </section>

        <section className="cta-block">
          <div>
            <h2>
              {ctaData.headingTop}
              <span className="accent">{ctaData.headingAccent}</span>
            </h2>
            <p>{ctaData.text}</p>
            <div className="cta-pills">
              {ctaData.pills.map((pill) => (
                <span key={pill} className="cta-pill">
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="cta-contacts">
            {ctaData.contacts.map((contact) => (
              <div key={contact.label} className="contact-row">
                <div className="icon-box" style={contact.iconStyle ?? {}}>
                  {contact.icon}
                </div>
                <div className="info">
                  <div className="label">{contact.label}</div>
                  <div className="val">{contact.value}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="footer-note">
          {footerData.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <p>
            <strong>{footerData.companyOne}</strong> · {footerData.location} &nbsp;|&nbsp; <strong>{footerData.companyTwo}</strong> · {footerData.companyTwoSub}
            <br />
            <span style={footerData.highlightStyle}>{footerData.highlightText}</span>
          </p>
        </div>
      </div>
    </>
  );
}
