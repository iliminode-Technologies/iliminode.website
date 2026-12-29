import { useEffect, useState, type FormEvent } from 'react';
import fergusonPortrait from '../assets/images/team/Ferguson.jpeg';
import augustinePortrait from '../assets/images/team/augustine.jpg';
import '../styles/studio-home.css';

declare global {
  interface Window {
    Calendly?: {
      initBadgeWidget: (options: {
        url: string;
        text: string;
        color: string;
        textColor: string;
        branding: boolean;
        position?: 'left' | 'right';
      }) => void;
    };
    __iliminodeCalendlyBadgeInitialized?: boolean;
  }
}

let calendlyWidgetPromise: Promise<void> | undefined;

function loadCalendlyWidget() {
  if (window.Calendly) return Promise.resolve();
  if (calendlyWidgetPromise) return calendlyWidgetPromise;

  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'https://assets.calendly.com/assets/external/widget.css';
  document.head.appendChild(stylesheet);

  calendlyWidgetPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      calendlyWidgetPromise = undefined;
      reject(new Error('Calendly widget failed to load.'));
    };
    document.body.appendChild(script);
  });

  return calendlyWidgetPromise;
}

const calendlyBookingUrl = import.meta.env.VITE_CALENDLY_BOOKING_URL
  || import.meta.env.VITE_CALENDLY_WEBHOOK_URL
  || 'https://calendly.com/iliminode/30min';
const services = [
  {
    number: '01',
    name: 'Launch',
    category: 'Brand + Website',
    description: 'Create a clear, professional first impression for your business or organization.',
    previewLabel: 'BRAND IDENTITY',
    previewImage: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85',
    previewAlt: 'Colourful graphic design materials arranged on a desk',
    includes: [
      'Logo, colors & clean visual identity',
      'Social profile kit & launch graphics',
      'Mobile-first website with contact, booking, or payment link',
    ],
    bestFor: 'Churches, schools, startups & SMEs',
  },
  {
    number: '02',
    name: 'Grow',
    category: 'Media & Marketing',
    description: 'Keep your brand active and visible with consistent, useful marketing content.',
    previewLabel: 'CAMPAIGN CONTENT',
    previewImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85',
    previewAlt: 'Live event with a crowd and colourful stage lighting',
    includes: [
      'Monthly branded flyers, menus & promo graphics',
      'Short-form video for Reels, Shorts & TikTok',
      'Campaign visuals tailored to your audience',
    ],
    bestFor: 'Active brands, churches & restaurants',
  },
  {
    number: '03',
    name: 'Automate',
    category: 'Apps, Software & AI',
    description: 'Build simple digital tools that save time, improve service, and reduce manual work.',
    previewLabel: 'DIGITAL PRODUCT',
    previewImage: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=85',
    previewAlt: 'Mobile phone displaying a digital product interface',
    includes: [
      'Custom web portals, dashboards & mobile apps',
      'Direct ordering, online giving & payment integrations',
      'AI/WhatsApp bots and workflow automation',
    ],
    bestFor: 'Schools, food chains & scaling companies',
  },
];

const industries = [
  {
    name: 'Churches & Ministries',
    sector: 'Church',
    summary: 'Make every touchpoint feel welcoming, from Sunday announcements to a first-time visitor’s next step.',
    capabilities: ['Sermon reels', 'Event flyers', 'Online giving', 'First-timer tracking'],
  },
  {
    name: 'Schools & Institutions',
    sector: 'School',
    summary: 'Help families discover your school and make the journey from admission to updates feel simple.',
    capabilities: ['School branding', 'Admission promos', 'Student portals', 'Parent alerts'],
  },
  {
    name: 'Restaurants & Food Chains',
    sector: 'Restaurant',
    summary: 'Turn hungry attention into orders with appetizing content and a direct path to your menu.',
    capabilities: ['Menus & food reels', 'QR menus', 'Direct ordering', 'Campaign visuals'],
  },
  {
    name: 'Companies & Startups',
    sector: 'Company',
    summary: 'Build a credible brand and useful digital systems that can grow alongside the business.',
    capabilities: ['Visual identity', 'Pitch decks', 'Web & mobile apps', 'AI automation'],
  },
];

const simpleServices = [
  { number: '01', name: 'Web Development', description: 'Responsive websites, e-commerce, and web apps that make it easy for people to find and use your business.' },
  { number: '02', name: 'Mobile Apps', description: 'Useful iOS and Android apps that bring your services closer to your customers.' },
  { number: '03', name: 'Software Development', description: 'Custom portals, dashboards, and business tools made for the way your team works.' },
  { number: '04', name: 'AI & Machine Learning', description: 'Smart automation, AI features, and data-driven tools for real-world problems.' },
  { number: '05', name: 'Branding', description: 'Memorable brand identities, visual systems, and design assets for your organization.' },
  { number: '06', name: 'Multimedia', description: 'Graphic design, video editing, and campaign content that brings your message to life.' },
];

const workPreviews = [
  {
    category: 'Brand + Website',
    title: 'A launch-ready brand presence',
    description: 'A clear visual identity paired with a welcoming, mobile-first website.',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Colourful graphic design materials arranged on a desk',
  },
  {
    category: 'Media + Campaigns',
    title: 'Campaign content people notice',
    description: 'Branded graphics and short-form video shaped around a clear message.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Live event with a crowd and colourful stage lighting',
  },
  {
    category: 'Apps + Automation',
    title: 'Digital tools that save steps',
    description: 'A simple portal or dashboard designed around everyday tasks.',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Mobile phone displaying a digital product interface',
  },
];

const teamRoles = [
  {
    number: '01',
    name: 'Charles Kofi Agyemang',
    title: 'Creative & Multimedia Lead',
    details: 'Brand, graphics, video & motion QA',
    initials: 'C',
  },
  {
    number: '02',
    name: 'Anokye Ferguson Adu',
    title: 'Engineering & AI Lead',
    details: 'Web, mobile, software & automation',
    initials: 'E',
    image: fergusonPortrait,
  },
  {
    number: '03',
    name: 'Augustine Owusu Fordjour',
    title: 'Growth, Strategy & Operations Lead',
    details: 'Outreach, proposals & delivery',
    initials: 'G',
    image: augustinePortrait,
  },

   {
    number: '04',
    name: 'seidu Yasir',
    title: 'Software Engineer',
    details: 'AI/ML Engineer and Web',
    initials: 'SY',
  },
];

type DiscoveryForm = {
  name: string;
  email: string;
  organization: string;
  sector: string;
  packageInterest: string;
  brief: string;
  sampleRequested: boolean;
  sampleAsset: string;
};

const initialForm: DiscoveryForm = {
  name: '',
  email: '',
  organization: '',
  sector: '',
  packageInterest: '',
  brief: '',
  sampleRequested: false,
  sampleAsset: 'Redesigned flyer',
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4 10h11M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function StudioHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState<DiscoveryForm>(() => ({
    ...initialForm,
    packageInterest: new URLSearchParams(window.location.search).get('package') ?? '',
  }));
  const [submission, setSubmission] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    loadCalendlyWidget()
      .then(() => {
        if (!isMounted || !window.Calendly || window.__iliminodeCalendlyBadgeInitialized) return;

        window.Calendly.initBadgeWidget({
          url: calendlyBookingUrl,
          text: 'Book a 15-Min Call',
          color: '#0069ff',
          textColor: '#ffffff',
          branding: true,
          position: 'left',
        });
        window.__iliminodeCalendlyBadgeInitialized = true;
      })
      .catch((error: unknown) => console.error(error));

    return () => {
      isMounted = false;
    };
  }, []);

  const requestSample = () => {
    setForm((current) => ({ ...current, sampleRequested: true }));
    setSubmission('idle');
    setMenuOpen(false);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const updateForm = (field: keyof DiscoveryForm, value: string | boolean) => {
    setForm((current) => ({ ...current, [field]: value }));
    setSubmission('idle');
  };

  const submitDiscovery = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmission('idle');

    const message = [
      `Organization: ${form.organization}`,
      `Sector: ${form.sector}`,
      `Service/package interest: ${form.packageInterest}`,
      `Brief: ${form.brief}`,
      `1-asset sample requested: ${form.sampleRequested ? `Yes — ${form.sampleAsset}` : 'No'}`,
    ].join('\n');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: `Studio discovery — ${form.packageInterest || 'new project'}`,
          message,
        }),
      });

      if (!response.ok) throw new Error('The request could not be sent.');
      setSubmission('success');
      setForm(initialForm);
    } catch {
      setSubmission('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="studio-site">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="Iliminode home" onClick={() => setMenuOpen(false)}>
            <img className="wordmark-logo" src="/iliminode_logo.svg" alt="" />
            <span>Iliminode</span>
          </a>
          <button
            className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
          <nav id="primary-navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#industries" onClick={() => setMenuOpen(false)}>Who we help</a>
            <a href="#work" onClick={() => setMenuOpen(false)}>Our work</a>
            <a href="#team" onClick={() => setMenuOpen(false)}>Team</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a className="button button-dark nav-book" href={calendlyBookingUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>
              Book a call <ArrowIcon />
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Creative and digital services · Kumasi, Ghana</p>
            <h1 id="hero-title">Help your business look better and <span>work smarter.</span></h1>
            <p className="hero-description">We create brands, websites, marketing content, apps, and simple digital tools to help your organization grow.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={calendlyBookingUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>
                Schedule a free call <ArrowIcon />
              </a>
              <a className="text-button" href="/services">
                See our services <ArrowIcon />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="avatar-stack" aria-hidden="true"><i>C</i><i>E</i><i>G</i></span>
              <span>A small expert team, working directly with you.</span>
            </div>
          </div>

          <div className="hero-visual">
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85"
              alt="Bright, collaborative creative studio workspace"
              fetchPriority="high"
            />
            <div className="hero-image-caption"><span>ILIMINODE · KUMASI, GHANA</span><strong>Good ideas, made real.</strong></div>
          </div>
        </section>

        <div className="trust-strip" aria-label="Services at a glance">
          <div className="section-wrap trust-inner">
            <span>Everything you need, in one place</span>
            <div><i>01</i> Branding & design</div>
            <div><i>02</i> Websites & apps</div>
            <div><i>03</i> Smart automation</div>
          </div>
        </div>

        <section className="home-services-section section-wrap" id="services" aria-labelledby="home-services-title">
          <div className="section-heading">
            <div><p className="eyebrow">What we do</p><h2 id="home-services-title">Simple services<br /><span>for your next step.</span></h2></div>
            <p className="section-intro">From a first brand identity to custom software and AI, we bring design and technology together to help your organization move forward.</p>
          </div>
          <div className="home-services-grid">
            {simpleServices.map((service) => (
              <article className="home-service-card" key={service.number}>
                <span className="home-service-number">{service.number}</span>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <a className="card-link" href="#contact" onClick={() => updateForm('packageInterest', service.name)}>Discuss this service <ArrowIcon /></a>
              </article>
            ))}
          </div>
          <a className="home-services-more" href="/services">View all services and packages <ArrowIcon /></a>
        </section>

        <section className="section-wrap section-block" id="packages" aria-labelledby="services-title">
          <div className="section-heading">
            <div><p className="eyebrow">Choose what you need</p><h2 id="services-title">Packages shaped<br /><span>around your goals.</span></h2></div>
            <p className="section-intro">Start with a brand, grow your audience, or save time with useful digital tools. We’ll shape the scope around your needs.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-top"><span>{service.number}</span><span className="service-category">{service.category}</span></div>
                <div className={`service-visual service-visual-${service.number}`}>
                  <img className="service-visual-image" src={service.previewImage} alt={service.previewAlt} loading="lazy" decoding="async" />
                  <span className="service-visual-label">{service.previewLabel}</span>
                  {service.number === '01' && (
                    <div className="brand-preview motion-float" aria-hidden="true">
                      <span className="brand-preview-symbol">i.</span>
                      <span className="brand-preview-copy"><strong>YOUR BRAND</strong><small>Identity system</small></span>
                      <span className="brand-swatches"><i /><i /><i /></span>
                    </div>
                  )}
                  {service.number === '02' && (
                    <>
                      <div className="media-play motion-pulse" aria-hidden="true"><span>▶</span></div>
                      <div className="media-timeline" aria-hidden="true"><span>REEL PREVIEW</span><i><b /></i><small>00:18</small></div>
                    </>
                  )}
                  {service.number === '03' && (
                    <div className="automation-preview motion-float" aria-hidden="true">
                      <div className="automation-preview-top"><span>OVERVIEW</span><span className="automation-live">● LIVE</span></div>
                      <strong>24 orders</strong>
                      <div className="automation-bars"><i /><i /><i /><i /><i /><i /><i /></div>
                      <small>Workflow running smoothly</small>
                    </div>
                  )}
                </div>
                <h3>{service.name}<span>.</span></h3>
                <p className="service-description">{service.description}</p>
                <ul className="check-list">{service.includes.map((item) => <li key={item}><span aria-hidden="true">+</span>{item}</li>)}</ul>
                <p className="best-for"><span>Best for</span>{service.bestFor}</p>
                <a className="card-link" href="#contact" onClick={() => updateForm('packageInterest', service.name)}>
                  Explore {service.name} <ArrowIcon />
                </a>
              </article>
            ))}
          </div>
          <p className="package-note"><span aria-hidden="true">i</span> Fixed-scope packages include 2 consolidated revision rounds per phase; domains, hosting, and paid licenses billed directly.</p>
        </section>

        <section className="industries-section" id="industries" aria-labelledby="industries-title">
          <div className="section-wrap">
            <div className="section-heading">
              <div><p className="eyebrow">Services for local and growing organizations</p><h2 id="industries-title">Who we <span>help.</span></h2></div>
              <p className="section-intro">Practical design and technology support for businesses, schools, churches, restaurants, and startups.</p>
            </div>
            <div className="industry-grid">
              {industries.map((industry, index) => (
                <article className="industry-card" key={industry.name}>
                  <span className="industry-number">0{index + 1}</span>
                  <h3>{industry.name}</h3>
                  <p>{industry.summary}</p>
                  <ul>{industry.capabilities.slice(0, 3).map((capability) => <li key={capability}>{capability}</li>)}</ul>
                  <a className="card-link" href="#contact" onClick={() => updateForm('sector', industry.sector)}>Talk about your project <ArrowIcon /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div><p className="eyebrow">Project catalogue · Concept examples</p><h2 id="work-title">Ideas made <span>visible.</span></h2></div>
            <div className="work-heading-aside"><p className="section-intro">Explore the kinds of brand, media, and digital projects we can create for your team.</p><button className="text-button" type="button" onClick={requestSample}>Request a sample <ArrowIcon /></button></div>
          </div>
          <div className="work-grid">
            {workPreviews.map((item, index) => (
              <article className="work-card" key={item.category}>
                <div className="work-image-wrap">
                  <img className="work-image" src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
                  <span className="work-image-number">0{index + 1}</span>
                </div>
                <div className="work-card-body">
                  <span className="work-category">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <button className="card-link" type="button" onClick={requestSample}>Request a sample <ArrowIcon /></button>
                </div>
              </article>
            ))}
          </div>
          <p className="work-disclaimer">Images are illustrative concept references, not commissioned client projects.</p>
        </section>

        <section className="team-section" id="team" aria-labelledby="team-title">
          <div className="section-wrap">
            <div className="team-heading"><div><p className="eyebrow">Founding team ·</p><h2 id="team-title">Meet the team<br /><span>The amazing people behind our work</span></h2></div><p className="section-intro">Senior-level creative and technical thinking, with a direct line from first conversation to final delivery.</p></div>
            <div className="team-grid">
              {teamRoles.map((member) => (
                <article className="team-card" key={member.number}>
                  <div className={`team-avatar team-avatar-${member.number}`} aria-hidden="true">{member.image ? <img src={member.image} alt="" /> : <><span>{member.initials}</span><i /></>}</div>
                  <div className="team-card-copy"><span className="team-number">{member.number} / STUDIO</span><p className="team-name">{member.name}</p><h3>{member.title}</h3><p>{member.details}</p></div>
                  <ArrowIcon />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-wrap contact-layout">
            <div className="contact-copy">
              <p className="eyebrow"><span className="status-dot" /> Your next step starts here</p>
              <h2 id="contact-title">Tell us what you<br />want to <span>create.</span></h2>
              <p className="section-intro">Share a few details about your idea. We’ll reply with a clear next step and explain how we can help.</p>
              <div className="contact-direct"><span>Prefer email?</span><a href="mailto:iliminode@gmail.com">iliminode@gmail.com <ArrowIcon /></a></div>
              <div className="contact-location"><span className="location-mark" aria-hidden="true">⌖</span><span>Kumasi, Ghana<br /><i>Remote-first · Working worldwide</i></span></div>
            </div>
            <div className="contact-form-card">
              {submission === 'success' ? (
                <div className="form-confirmation" role="status" aria-live="polite">
                  <span className="confirmation-mark" aria-hidden="true">✓</span>
                  <p className="eyebrow">Message received</p>
                  <h3>Thanks for reaching out.</h3>
                  <p>We’ll be in touch soon to talk through your project and the best next step.</p>
                  <button className="text-button" type="button" onClick={() => setSubmission('idle')}>Send another message <ArrowIcon /></button>
                </div>
              ) : (
                <>
                  <div className="form-heading"><div><span className="form-step">START HERE</span><h3>How can we help?</h3><p className="form-helper">Name and email are required. The rest is optional.</p></div><span className="form-spark" aria-hidden="true">✳</span></div>
                  <form onSubmit={submitDiscovery}>
                    <div className="form-row">
                      <label>Name<input name="name" autoComplete="name" value={form.name} onChange={(event) => updateForm('name', event.target.value)} placeholder="Your name" required /></label>
                      <label>Email<input name="email" type="email" autoComplete="email" value={form.email} onChange={(event) => updateForm('email', event.target.value)} placeholder="you@company.com" required /></label>
                    </div>
                    <label>Organization <span>(optional)</span><input name="organization" autoComplete="organization" value={form.organization} onChange={(event) => updateForm('organization', event.target.value)} placeholder="Your organization" /></label>
                    <div className="form-row">
                      <label>Sector <span>(optional)</span><select name="sector" value={form.sector} onChange={(event) => updateForm('sector', event.target.value)}><option value="">Select a sector</option><option>Church</option><option>School</option><option>Restaurant</option><option>Company</option></select></label>
                      <label>Service or package interest <span>(optional)</span><select name="packageInterest" value={form.packageInterest} onChange={(event) => updateForm('packageInterest', event.target.value)}><option value="">Choose a service or package</option><option>Web Development</option><option>Mobile Apps</option><option>Software Development</option><option>AI &amp; Machine Learning</option><option>Branding</option><option>Multimedia</option><option>Launch</option><option>Grow</option><option>Automate</option><option>Not sure yet</option></select></label>
                    </div>
                    <label>Brief note <span>(optional)</span><textarea name="brief" rows={3} value={form.brief} onChange={(event) => updateForm('brief', event.target.value)} placeholder="What would you love to make easier or better?" /></label>
                    <div className="sample-option">
                      <label className="checkbox-label"><input type="checkbox" checked={form.sampleRequested} onChange={(event) => updateForm('sampleRequested', event.target.checked)} /><span className="custom-check" aria-hidden="true" />Request a 1-asset sample</label>
                      {form.sampleRequested && <label className="sample-select-label" htmlFor="sample-asset">Choose one<select id="sample-asset" value={form.sampleAsset} onChange={(event) => updateForm('sampleAsset', event.target.value)}><option>Redesigned flyer</option><option>30-second clip</option></select></label>}
                      {!form.sampleRequested && <span className="sample-hint">A redesigned flyer or 30-second clip</span>}
                    </div>
                    {submission === 'error' && <p className="form-error" role="alert">We couldn’t send your message just now. Please try again or email <a href="mailto:iliminode@gmail.com">iliminode@gmail.com</a>.</p>}
                    <button className="button button-primary submit-button" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send my message'} <ArrowIcon /></button>
                    <p className="privacy-note">By submitting, you agree to be contacted about your inquiry.</p>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <div className="footer-brand"><a className="wordmark wordmark-light" href="#top"><img className="wordmark-logo" src="/iliminode_logo.svg" alt="" /><span>Iliminode</span></a><p>Design, build, and automate—<br />under one roof.</p></div>
          <div className="footer-location"><span className="footer-label">Based in</span><p>Kumasi, Ghana<br /><span>Remote-first · Worldwide</span></p></div>
          <div className="footer-contact"><span className="footer-label">Get in touch</span><a href="mailto:iliminode@gmail.com">iliminode@gmail.com</a><a href="https://www.iliminode.com">iliminode.com</a></div>
          <div className="footer-social"><span className="footer-label">Find us</span><a href="https://www.linkedin.com/company/iliminode/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a><a href="https://twitter.com/iliminode" target="_blank" rel="noreferrer">X / Twitter <ArrowIcon /></a></div>
        </div>
        <div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} Iliminode. Built with intention.</span><a href="#top">Back to top ↑</a><span>Digital Product & Creative Studio</span></div>
      </footer>
    </div>
  );
}

export default StudioHome;