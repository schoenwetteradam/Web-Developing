const services = [
  {
    title: 'Strategy & Transformation',
    description:
      'Roadmaps, operating models, and executive alignment that give every initiative a measurable line of sight to business outcomes.',
    items: ['Enterprise discovery & listening tours', 'Portfolio prioritization and value mapping', 'Executive workshops & decision sprints']
  },
  {
    title: 'Digital & Product Delivery',
    description:
      'Cross-functional delivery leadership for products, platforms, and data experiences that ship on time and delight stakeholders.',
    items: ['Program leadership & PMO build-outs', 'Service design & product coaching', 'Data storytelling, dashboards, and analytics modernization']
  },
  {
    title: 'Operations & Enablement',
    description:
      'Repeatable playbooks, governance, and talent development that scale with you and keep critical work on-track.',
    items: ['Process diagnostics & gap closure', 'Change management and communication plans', 'Center-of-excellence design & training']
  }
];

const approachSteps = [
  {
    title: 'Clarify the mandate',
    text: 'We listen first—aligning stakeholders on the decisions that matter and the constraints that define success.'
  },
  {
    title: 'Co-design the plan',
    text: 'We build collaborative roadmaps with milestones, owners, and metrics everyone can rally behind.'
  },
  {
    title: 'Lead the delivery',
    text: 'We embed with your teams, remove blockers early, and keep leadership informed with transparent reporting.'
  },
  {
    title: 'Measure & sustain',
    text: 'We operationalize the wins—documenting playbooks and coaching teams so momentum keeps building.'
  }
];

const caseStudies = [
  {
    name: 'Healthcare platform launch',
    impact: '5-state rollout in under 6 months with a 28% increase in clinician adoption.',
    tags: ['Regulated environments', 'Human-centered design', 'Analytics insights']
  },
  {
    name: 'Supply chain modernization',
    impact: 'Reduced manual reconciliation by 40% while standing up a data quality governance model.',
    tags: ['Operations', 'Data governance', 'Automation']
  },
  {
    name: 'Growth-ready PMO',
    impact: 'Built a portfolio intake and prioritization process that doubled delivery throughput year over year.',
    tags: ['Program leadership', 'Change management', 'Executive communication']
  }
];

const testimonials = [
  {
    quote:
      'Schoenwetter & Sons brought clarity to a complex initiative. Their facilitation style kept executives aligned while still moving the work forward at speed.',
    name: 'Chief Operations Officer, National Services Firm'
  },
  {
    quote:
      'They have a knack for translating technical detail into business decisions. Our teams trust them because they show up, listen, and deliver.',
    name: 'VP of Product, B2B SaaS'
  }
];

const capabilityHighlights = [
  {
    title: 'Sector range',
    text: 'Healthcare, SaaS, manufacturing, and public-sector programs—adaptive playbooks tailored to regulated and high-growth environments alike.'
  },
  {
    title: 'Leaders who build',
    text: 'Partners stay hands-on: mapping processes, facilitating workshops, and standing up the governance to keep great ideas funded and delivered.'
  },
  {
    title: 'Transparent delivery',
    text: 'Concise executive updates, clear risk management, and metrics that put outcomes ahead of activity.'
  }
];

function App() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">Schoenwetter & Sons LLC</div>
        <nav>
          <a href="#services">Services</a>
          <a href="#approach">Approach</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="cta" href="#contact">Start a project</a>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero__background" aria-hidden="true" />
          <div className="hero__content">
            <div className="hero__copy">
              <p className="eyebrow">Trusted consultants for pivotal initiatives</p>
              <h1>We turn complex plans into confident delivery.</h1>
              <p className="lede">
                Schoenwetter & Sons LLC is a boutique consulting firm that blends executive facilitation, delivery leadership,
                and design-forward storytelling to unlock progress on your most visible programs.
              </p>
              <div className="hero__actions">
                <a className="btn btn-primary" href="#contact">Book a discovery call</a>
                <a className="btn btn-secondary" href="#services">See our services</a>
              </div>
              <div className="hero__stats">
                <div>
                  <strong>25+ years</strong>
                  <span>combined leadership across product, operations, and strategy</span>
                </div>
                <div>
                  <strong>Multi-sector</strong>
                  <span>experience spanning healthcare, SaaS, manufacturing, and public sector</span>
                </div>
                <div>
                  <strong>Outcome-first</strong>
                  <span>roadmaps with clear metrics, risks, and decision owners</span>
                </div>
              </div>
            </div>
            <div className="hero__panel">
              <div className="panel__header">
                <h2>Engagement snapshot</h2>
                <p>How we typically start working together.</p>
              </div>
              <ul className="panel__list">
                <li>
                  <div>
                    <p className="label">Week 1</p>
                    <h3>Alignment & Intake</h3>
                    <p>Stakeholder listening, goal definition, and decision mapping.</p>
                  </div>
                  <span className="time">2 workshops</span>
                </li>
                <li>
                  <div>
                    <p className="label">Weeks 2-3</p>
                    <h3>Roadmap & Design</h3>
                    <p>Co-create the plan, prioritize dependencies, and design reporting rhythms.</p>
                  </div>
                  <span className="time">1-2 sprints</span>
                </li>
                <li>
                  <div>
                    <p className="label">Weeks 4+</p>
                    <h3>Delivery Leadership</h3>
                    <p>Embedded support, executive-ready communications, and measurable outcomes.</p>
                  </div>
                  <span className="time">Retained</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="section__header">
            <p className="eyebrow">Services</p>
            <h2>What we do best</h2>
            <p className="section__lede">Structured delivery, thoughtful change management, and the clarity teams need to move.</p>
          </div>
          <div className="card-grid">
            {services.map((service) => (
              <article className="card" key={service.title}>
                <div className="card__heading">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="approach">
          <div className="section__header">
            <p className="eyebrow">Approach</p>
            <h2>Partners who work the way you do</h2>
            <p className="section__lede">A hands-on model that keeps leaders informed and teams empowered.</p>
          </div>
          <div className="timeline">
            {approachSteps.map((step, index) => (
              <div className="timeline__item" key={step.title}>
                <div className="timeline__badge">{index + 1}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section muted" id="work">
          <div className="section__header">
            <p className="eyebrow">Selected work</p>
            <h2>Where we make an impact</h2>
            <p className="section__lede">Every engagement is framed around measurable results and a narrative your stakeholders can stand behind.</p>
          </div>
          <div className="case-grid">
            {caseStudies.map((item) => (
              <article className="case-card" key={item.name}>
                <h3>{item.name}</h3>
                <p className="impact">{item.impact}</p>
                <div className="tag-row">
                  {item.tags.map((tag) => (
                    <span className="tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="capabilities">
          <div className="section__header">
            <p className="eyebrow">Why Schoenwetter & Sons</p>
            <h2>Consultants you can count on</h2>
            <p className="section__lede">A balanced team of strategists and builders who deliver with empathy, rigor, and transparency.</p>
          </div>
          <div className="highlight-grid">
            {capabilityHighlights.map((item) => (
              <div className="highlight" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="quote-block">
            <p>
              “We have the courage to ask the hard questions, the patience to listen, and the discipline to keep teams moving. That is how we protect your timeline and your reputation.”
            </p>
            <span>— The Schoenwetter & Sons leadership team</span>
          </div>
        </section>

        <section className="section muted" id="team">
          <div className="section__header">
            <p className="eyebrow">Team</p>
            <h2>Experienced, approachable leaders</h2>
            <p className="section__lede">You work directly with principals who have sat in the executive seat and led delivery teams.</p>
          </div>
          <div className="team">
            <div className="team__card">
              <h3>Adam Schoenwetter</h3>
              <p>Principal consultant for strategy, product delivery, and design-led facilitation. Adam specializes in bringing clarity to complex programs.</p>
            </div>
            <div className="team__card">
              <h3>Andrew Schoenwetter</h3>
              <p>Principal consultant for operations, data storytelling, and change management. Andrew builds the systems that sustain momentum.</p>
            </div>
          </div>
          <div className="testimonials">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.quote}>
                <p>“{testimonial.quote}”</p>
                <cite>{testimonial.name}</cite>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <div className="section__header">
            <p className="eyebrow">Contact</p>
            <h2>Ready to move your initiative forward?</h2>
            <p className="section__lede">Tell us about your goals and we will schedule a discovery session within one business day.</p>
          </div>
          <div className="contact">
            <div className="contact__details">
              <div>
                <p className="label">Email</p>
                <p className="detail">hello@schoenwetter-and-sons-llc.com</p>
              </div>
              <div>
                <p className="label">Phone</p>
                <p className="detail">(555) 867-2024</p>
              </div>
              <div>
                <p className="label">Availability</p>
                <p className="detail">Engagements across North America; remote-first with on-site options.</p>
              </div>
              <div className="cta-stack">
                <a className="btn btn-primary" href="mailto:hello@schoenwetter-and-sons-llc.com">Email the principals</a>
                <a className="btn btn-secondary" href="#services">View service menu</a>
              </div>
            </div>
            <form className="contact__form">
              <label>
                <span className="label">Name</span>
                <input type="text" name="name" placeholder="Your name" required />
              </label>
              <label>
                <span className="label">Work email</span>
                <input type="email" name="email" placeholder="you@company.com" required />
              </label>
              <label>
                <span className="label">What do you want to achieve?</span>
                <textarea name="message" rows="5" placeholder="Tell us about the outcomes you need"></textarea>
              </label>
              <button type="submit" className="btn btn-primary">Send message</button>
              <p className="form-note">We respond within one business day and keep your details confidential.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__brand">
          <p className="brand">Schoenwetter & Sons LLC</p>
          <p>Consulting for leaders who want momentum, clarity, and measurable results.</p>
        </div>
        <div className="footer__links">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer__meta">© {new Date().getFullYear()} Schoenwetter & Sons LLC. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default App;
