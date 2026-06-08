import React from "react";
import { motion, useReducedMotion } from "framer-motion";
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
  termsData,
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

const sectionStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.16,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28, scale: 0.987 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.74, ease: [0.24, 0.8, 0.32, 1] },
  },
};

const softReveal = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.82, ease: "easeOut" },
  },
};

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const revealProps = shouldReduceMotion
    ? {}
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.18 } };

  const cardHover = shouldReduceMotion
    ? {}
    : {
        whileHover: { y: -5, scale: 1.008, transition: { duration: 0.24, ease: "easeOut" } },
        whileTap: { scale: 0.995 },
      };

  return (
    <>
      <motion.section
        className="hero"
        variants={softReveal}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.86, ease: [0.24, 0.8, 0.32, 1] }}
      >
        <motion.div className="hero-content" variants={sectionStagger}>
          <motion.span className="hero-eyebrow" variants={fadeUp}>
            {heroData.eyebrow}
          </motion.span>
          <motion.h1 variants={fadeUp}>
            {heroData.title[0]}
            <br />
            <span className="accent">{heroData.title[1]}</span>
            {heroData.title[2]}
          </motion.h1>
          <motion.p className="hero-sub" variants={fadeUp}>
            {heroData.subtitle}
          </motion.p>

          <motion.div className="hero-brands" variants={sectionStagger}>
            {heroData.brands.map((brand) => (
              <motion.div
                key={brand.name}
                className={`brand-pill ${brand.className}`}
                variants={fadeUp}
                {...cardHover}
              >
                <span className="dot" />
                {brand.name}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div className="hero-batch" variants={fadeUp}>
          {heroData.batch}
        </motion.div>
      </motion.section>

      <div className="page">
        <motion.section className="dashboard" variants={sectionStagger} {...revealProps}>
          <motion.h2 className="dashboard-title" variants={fadeUp}>
            {dashboardData.heading}
            <span className="accent">{dashboardData.headingAccent}</span>
          </motion.h2>
          <motion.p className="dashboard-sub" variants={fadeUp}>
            {dashboardData.subtitle}
          </motion.p>

          <motion.div className="dashboard-grid" variants={sectionStagger}>
            {dashboardData.stats.map((stat) => (
              <motion.div
                key={stat.label}
                className={`stat-card ${stat.className}`}
                variants={fadeUp}
                {...cardHover}
              >
                <div className="stat-num">{stat.value}</div>
                <div className="stat-lbl">{stat.label}</div>
                <div className="stat-sub">{stat.note}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="dashboard-grid" variants={sectionStagger}>
            {dashboardData.secondaryStats.map((stat) => (
              <motion.div
                key={stat.label}
                className={`stat-card ${stat.className}`}
                variants={fadeUp}
                {...cardHover}
              >
                <div className="stat-num">{stat.value}</div>
                <div className="stat-lbl">{stat.label}</div>
                <div className="stat-sub">{stat.note}</div>
              </motion.div>
            ))}
          </motion.div>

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
        </motion.section>

        <motion.section className="philosophy" variants={sectionStagger} {...revealProps}>
          <motion.div className="philosophy-text" variants={fadeUp}>
            {philosophyData.quote}
          </motion.div>
          <motion.div className="philosophy-attribution" variants={fadeUp}>
            {philosophyData.attribution}
          </motion.div>
        </motion.section>

        <motion.section className="why-section" variants={sectionStagger} {...revealProps}>
          <motion.p className="section-eyebrow" variants={fadeUp}>
            {whyReasons.eyebrow}
          </motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            {whyReasons.heading}
            <span className="accent">{whyReasons.headingAccent}</span>
          </motion.h2>
          <motion.p className="section-intro" variants={fadeUp}>
            {whyReasons.intro}
          </motion.p>

          <motion.div className="why-grid" variants={sectionStagger}>
            {whyReasons.items.map((item) => (
              <motion.div
                key={item.title}
                className={`why-card ${item.className}`}
                variants={fadeUp}
                {...cardHover}
              >
                <span className="why-icon">{item.icon}</span>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-body">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section className="framework slide-section" variants={sectionStagger} {...revealProps}>
          <motion.p className="section-eyebrow" variants={fadeUp}>
            {frameworkRows.eyebrow}
          </motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            {frameworkRows.heading}
            <span className="accent">{frameworkRows.headingAccent}</span>
          </motion.h2>
          <motion.p className="section-intro" variants={fadeUp}>
            {frameworkRows.intro}
          </motion.p>

          <motion.table className="overview-table" variants={sectionStagger}>
            <thead>
              <tr>
                {frameworkRows.tableHeaders.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <motion.tbody>
              {frameworkRows.rows.map((row) => (
                <motion.tr key={row.number} variants={fadeUp}>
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
                </motion.tr>
              ))}
            </motion.tbody>
          </motion.table>
        </motion.section>

        <motion.section className="roadmap-section" variants={sectionStagger} {...revealProps}>
          <motion.h3 className="roadmap-title" variants={fadeUp}>
            {roadmapSteps.heading}
          </motion.h3>
          <motion.p className="roadmap-sub" variants={fadeUp}>
            {roadmapSteps.subtitle}
          </motion.p>
          <motion.div className="roadmap-grid" variants={sectionStagger}>
            {roadmapSteps.steps.map((step) => (
              <motion.div
                key={step.stage}
                className={`roadmap-step ${step.className}`}
                variants={fadeUp}
                {...cardHover}
              >
                <div className="roadmap-stage">{step.stage}</div>
                <div className="roadmap-yr">{step.period}</div>
                <div className="roadmap-eng">{step.engagement}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <div className="ornate-divider">
          <div className="line" />
          <div className="dot" />
          <div className="line" />
        </div>

        {engagements.map((engagement) => (
          <motion.section
            key={engagement.code}
            className={`eng-block slide-section ${engagement.className}`}
            variants={fadeUp}
            {...cardHover}
            {...revealProps}
          >
            <motion.div className={`eng-header ${engagement.className}`} variants={sectionStagger}>
              <motion.div className="eng-meta" variants={fadeUp}>
                <span className="eng-code">{engagement.code}</span>
                <span className="eng-num-big">{engagement.number}</span>
              </motion.div>
              <motion.h3 className="eng-name" variants={fadeUp}>
                {engagement.name} <span className="em">— {engagement.subTitle}</span>
              </motion.h3>
              <motion.p className="eng-tagline" variants={fadeUp}>
                {engagement.tagline}
              </motion.p>
            </motion.div>
            <motion.div className="eng-meta-strip" variants={fadeUp}>
              <div className="meta-item">
                <span className="lbl">Ideal For</span>
                <span className="val">{engagement.idealFor}</span>
              </div>
              <div className="meta-item">
                <span className="lbl">Duration</span>
                <span className="val">{engagement.duration}</span>
              </div>
            </motion.div>
            <motion.div className="eng-body" variants={fadeUp}>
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
            </motion.div>
            <motion.div className={`eng-type-badge ${engagement.badgeClass}`} variants={fadeUp}>
              {engagement.typeLabel}
            </motion.div>
            {engagement.pricing && (
              <motion.div className="eng-pricing" variants={fadeUp}>
                <span className="eng-pricing-label">{engagement.pricing.label}</span>
                <span className="eng-pricing-value">{engagement.pricing.value}</span>
              </motion.div>
            )}
            {engagement.logistics && (
              <motion.div className="eng-logistics" variants={fadeUp}>
                <div>
                  <span className="lgx-label">{engagement.logistics.label}</span>
                  <span className="lgx-value">{engagement.logistics.value}</span>
                </div>
              </motion.div>
            )}
          </motion.section>
        ))}

        <div className="ornate-divider">
          <div className="line" />
          <div className="dot" />
          <div className="line" />
        </div>

        <motion.section className="pap-section" variants={sectionStagger} {...revealProps}>
          <motion.p className="section-eyebrow" style={{ color: papData.eyebrowColor }} variants={fadeUp}>
            {papData.eyebrow}
          </motion.p>
          <motion.h2 className="pap-title" variants={fadeUp}>
            {papData.title}
          </motion.h2>
          <motion.p className="pap-sub" variants={fadeUp}>
            {papData.subtitle}
          </motion.p>

          <motion.div className="pap-formula" variants={fadeUp}>
            <div className="pap-formula-title">{papData.formulaTitle}</div>
            <div className="pap-formula-text">
              {renderTextSegments(papData.formulaSegments)}
            </div>
          </motion.div>

          <motion.div className="pap-bands" variants={sectionStagger}>
            {papData.bands.map((band) => (
              <motion.div key={band.range} className="pap-band" variants={fadeUp} {...cardHover}>
                <div className="ctc">{band.range}</div>
                <div className="fee">{band.fee}</div>
                <div className="fee-divider">— or —</div>
                <div className="fee-alt">{band.alt}</div>
                {/* <div className="fee-divider">— or —</div>
                <div className="fee-alt">{band.alt}</div> */}
                <div className="fee-divider">— or —</div>
                <div className="fee-sub">{band.note}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="pap-stipend-note" variants={fadeUp}>
            <p>{renderTextSegments(papData.stipendNote)}</p>
          </motion.div>
        </motion.section>

        <motion.section className="testimonials-section" variants={sectionStagger} {...revealProps}>
          <motion.p className="section-eyebrow" variants={fadeUp}> {testimonials.eyebrow}</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            {testimonials.heading}
            <span className="accent">{testimonials.headingAccent}</span>
          </motion.h2>
          <motion.p className="section-intro" variants={fadeUp}>
            {testimonials.intro}
          </motion.p>

          <motion.div className="test-grid" variants={sectionStagger}>
            {testimonials.items.map((item) => (
              <motion.div
                key={item.name}
                className={`test-card ${item.className}`}
                variants={fadeUp}
                {...cardHover}
              >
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
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.section className="quality-section" variants={sectionStagger} {...revealProps}>
          <motion.p className="section-eyebrow" variants={fadeUp}>
            {qualityCards.eyebrow}
          </motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            {qualityCards.heading}
            <span className="accent">{qualityCards.headingAccent}</span>
          </motion.h2>
          <motion.p className="section-intro" variants={fadeUp}>
            {qualityCards.intro}
          </motion.p>

          <motion.div className="quality-grid" variants={sectionStagger}>
            {qualityCards.items.map((item) => (
              <motion.div
                key={item.title}
                className={`quality-card ${item.className}`}
                variants={fadeUp}
                {...cardHover}
              >
                <h3 className="q-title">
                  <span className="q-icon">{item.icon}</span>
                  {item.title}
                </h3>
                <p className="q-body">{renderTextSegments(item.body)}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <div className="ornate-divider">
          <div className="line" />
          <div className="dot" />
          <div className="line" />
        </div>

        <motion.section variants={sectionStagger} {...revealProps}>
          <motion.p className="section-eyebrow" variants={fadeUp}>
            {partnerTiers.eyebrow}
          </motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            {partnerTiers.heading}
            <span className="accent">{partnerTiers.headingAccent}</span>
          </motion.h2>
          <motion.p className="section-intro" variants={fadeUp}>
            {partnerTiers.intro}
          </motion.p>

          {partnerTiers.tiers.map((tier) => (
            <motion.div key={tier.title} className="partner-tier" variants={fadeUp} {...cardHover}>
              <motion.div className={`partner-head ${tier.className}`} variants={fadeUp}>
                <span>{tier.title}</span>
                <span className="count">{tier.count}</span>
              </motion.div>
              <motion.div className="partner-list" variants={sectionStagger}>
                {tier.partners.map((partner) => (
                  <motion.span key={partner} className="partner-chip" variants={fadeUp} {...cardHover}>
                    {partner}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.section>

        <motion.section variants={sectionStagger} {...revealProps}>
          <motion.p className="section-eyebrow" variants={fadeUp}>
            {collegeNetworkRows.eyebrow}
          </motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            {collegeNetworkRows.heading}
            <span className="accent">{collegeNetworkRows.headingAccent}</span>
          </motion.h2>
          <motion.p className="section-intro" variants={fadeUp}>
            {collegeNetworkRows.intro}
          </motion.p>

          <motion.div className="college-network" variants={fadeUp}>
            <motion.div className="cn-list" variants={sectionStagger}>
              {collegeNetworkRows.rows.map((row) => (
                <motion.div
                  key={row.state}
                  className="cn-row"
                  style={{ borderColor: row.borderColor }}
                  variants={fadeUp}
                  {...cardHover}
                >
                  <div className="cn-state-name">{row.state}</div>
                  <div className="cn-cities-text">{row.cities}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.section>

        <motion.section className="ka-section" variants={sectionStagger} {...revealProps}>
          <motion.div className="ka-header" variants={fadeUp}>
            <motion.h3 className="ka-title" variants={fadeUp}>
              {kaData.title}
              <span className="accent">{kaData.accent}</span>
            </motion.h3>
            <motion.span className="ka-stat" variants={fadeUp}>
              {kaData.stat}
            </motion.span>
          </motion.div>
          <motion.div className="ka-grid" variants={sectionStagger}>
            {kaData.cities.map((city) => (
              <motion.div key={city.name} className="ka-city" variants={fadeUp} {...cardHover}>
                <div className="ka-c-count">{city.count}</div>
                <div className="ka-c-name">{city.name}</div>
                <div className="ka-c-desc">{city.description}</div>
              </motion.div>
            ))}
          </motion.div>
          <motion.p className="cn-note" style={{ color: kaData.noteColor }} variants={fadeUp}>
            {kaData.note}
          </motion.p>
        </motion.section>

        <motion.section className="terms-section" variants={sectionStagger} {...revealProps}>
          <motion.p className="section-eyebrow" variants={fadeUp}>{termsData.eyebrow}</motion.p>
          <motion.h2 className="section-title" variants={fadeUp}>
            {termsData.heading}
            <span className="accent">{termsData.headingAccent}</span>
          </motion.h2>
          <motion.p className="section-intro" variants={fadeUp}>{termsData.intro}</motion.p>

          <div className="terms-grid">
            <motion.div className="terms-card" variants={fadeUp}>
              <div className="terms-card-title">Payment Terms</div>
              <motion.table className="overview-table" variants={fadeUp}>
                <thead>
                  <tr>
                    <th>Term</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {termsData.rows.map((row) => (
                    <tr key={row.term}>
                      <td>{row.term}</td>
                      <td>{row.details}</td>
                    </tr>
                  ))}
                </tbody>
              </motion.table>
            </motion.div>

            <motion.div className="terms-card" variants={fadeUp}>
              <div className="terms-card-title">{termsData.responsibilitiesIntro}</div>
              <ul>
                {termsData.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="terms-card-title" style={{ marginTop: 32 }}>{termsData.pathForward.title}</div>
              <p className="terms-quote">{termsData.pathForward.quote}</p>
              <p className="terms-copy">{termsData.pathForward.text}</p>
              <table className="overview-table" style={{ marginTop: 20 }}>
                <thead>
                  <tr>
                    <th>Action</th>
                    <th>Owner</th>
                    <th>Timeline</th>
                  </tr>
                </thead>
                <tbody>
                  {termsData.pathForward.steps.map((step, index) => (
                    <tr key={`${step.action}-${index}`}>
                      <td>{step.action}</td>
                      <td>{step.owner}</td>
                      <td>{step.timeline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="terms-footer-note">{termsData.pathForward.footerNote}</div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section className="cta-block" variants={sectionStagger} {...revealProps}>
          <motion.div variants={fadeUp}>
            <motion.h2 variants={fadeUp}>
              {ctaData.headingTop}
              <span className="accent">{ctaData.headingAccent}</span>
            </motion.h2>
            <motion.p variants={fadeUp}>{ctaData.text}</motion.p>
            <motion.div className="cta-pills" variants={sectionStagger}>
              {ctaData.pills.map((pill) => (
                <motion.span key={pill} className="cta-pill" variants={fadeUp} {...cardHover}>
                  {pill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div className="cta-contacts" variants={sectionStagger}>
            {ctaData.contacts.map((contact) => (
              <motion.div key={contact.label} className="contact-row" variants={fadeUp}>
                <div className="icon-box" style={contact.iconStyle ?? {}}>
                  {contact.icon}
                </div>
                <div className="info">
                  <div className="label">{contact.label}</div>
                  <div className="val">{contact.value}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        <motion.div className="footer-note" variants={sectionStagger} {...revealProps}>
          {footerData.paragraphs.map((paragraph, index) => (
            <motion.p key={index} variants={fadeUp}>
              {paragraph}
            </motion.p>
          ))}
          <motion.p variants={fadeUp}>
            <strong>{footerData.companyOne}</strong> · {footerData.location} &nbsp;|&nbsp; <strong>{footerData.companyTwo}</strong> · {footerData.companyTwoSub}
            <br />
            <span style={footerData.highlightStyle}>{footerData.highlightText}</span>
          </motion.p>
        </motion.div>
      </div>
    </>
  );
}
