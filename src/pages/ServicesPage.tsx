import { useState } from 'react';
import '../styles/studio-home.css';
import '../styles/services-page.css';

const bookingUrl = import.meta.env.VITE_CALENDLY_BOOKING_URL
  || import.meta.env.VITE_CALENDLY_WEBHOOK_URL
  || 'https://calendly.com/iliminode/30min';

const packages = [
  {
    number: '01',
    name: 'Launch',
    category: 'Brand + Website',
    description: 'A clear, professional first impression for your business or organization.',
    includes: [
      'Logo, colors, and a clean visual identity',
      'Social profile kit and launch graphics',
      'Mobile-first website with contact, booking, or payment links',
    ],
    bestFor: 'Churches, schools, startups, and SMEs',
  },
  {
    number: '02',
    name: 'Grow',
    category: 'Media + Marketing',
    description: 'Consistent, useful marketing content to keep your brand active and visible.',
    includes: [
      'Branded flyers, menus, and promotional graphics',
      'Short-form video for Reels, Shorts, and TikTok',
      'Campaign visuals tailored to your audience',
    ],
    bestFor: 'Active brands, churches, and restaurants',
  },
  {
    number: '03',
    name: 'Automate',
    category: 'Apps + Digital Tools',
    description: 'Practical digital tools that save time, improve service, and reduce manual work.',
    includes: [
      'Custom web portals, dashboards, and mobile apps',
      'Ordering, online giving, and payment integrations',
      'AI/WhatsApp bots and workflow automation',
    ],
    bestFor: 'Schools, food chains, and scaling companies',
  },
];

const services = [
  {
    number: '01',
    title: 'Web Development',
    description: 'Responsive websites, e-commerce, and web apps designed to help people find and use your business.',
  },
  {
    number: '02',
    title: 'Mobile Apps',
    description: 'iOS and Android applications that make your service easy to access wherever your customers are.',
  },
  {
    number: '03',
    title: 'Software Development',
    description: 'Custom portals, dashboards, and business tools built around the way your team works.',
  },
  {
    number: '04',
    title: 'AI & Machine Learning',
    description: 'Useful AI features, smart automation, and data-driven tools that solve real workflow problems.',
  },
  {
    number: '05',
    title: 'Branding',
    description: 'Distinctive brand identities, visual systems, and design assets that make your organization memorable.',
  },
  {
    number: '06',
    title: 'Multimedia',
    description: 'Graphic design, video editing, and campaign content that brings your message to life.',
  },
];

function ServicesPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="studio-site services-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="/" aria-label="Iliminode home" onClick={() => setMenuOpen(false)}>
            <img className="wordmark-logo" src="/iliminode_logo.svg" alt="" />
            <span>Iliminode</span>
          </a>
          <button
            className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="services-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
          <nav id="services-navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="/services" aria-current="page" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="/#industries" onClick={() => setMenuOpen(false)}>Who we help</a>
            <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a className="button button-dark nav-book" href={bookingUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>
              Book a call <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="services-intro section-wrap" aria-labelledby="services-title">
          <p className="eyebrow"><span className="status-dot" /> Creative and digital services · Kumasi, Ghana</p>
          <h1 id="services-title">Creative and technology services <span>for what’s next.</span></h1>
          <p>From your first brand identity to custom software and AI, we bring design and technology together to help your organization move forward.</p>
          <a className="button button-primary" href="#offerings">Explore our services <span aria-hidden="true">↓</span></a>
        </section>

        <section className="services-offerings section-wrap" id="offerings" aria-labelledby="offerings-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 id="offerings-title">Six ways we can<br /><span>help you grow.</span></h2>
            </div>
            <p className="section-intro">Get one service or bring us a bigger challenge. We’ll help you choose a clear, practical next step.</p>
          </div>
          <div className="services-offering-grid">
            {services.map((service) => (
              <article className="services-offering-card" key={service.number}>
                <div className="services-offering-top"><span>{service.number}</span><span aria-hidden="true">↗</span></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href={`/?package=${encodeURIComponent(service.title)}#contact`}>Discuss this service <span aria-hidden="true">→</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="services-packages" id="packages" aria-labelledby="packages-title">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Services and packages</p>
                <h2 id="packages-title">A simple place<br /><span>to get started.</span></h2>
              </div>
              <p className="section-intro">Each package starts with a conversation. Tell us what you need and we’ll recommend a practical scope—no fixed price assumptions.</p>
            </div>
            <div className="service-grid services-package-grid">
              {packages.map((item) => (
                <article className="service-card services-package-card" key={item.number}>
                  <div className="service-card-top"><span>{item.number}</span><span className="service-category">{item.category}</span></div>
                  <h3>{item.name}<span>.</span></h3>
                  <p className="service-description">{item.description}</p>
                  <ul className="check-list">
                    {item.includes.map((feature) => <li key={feature}><span aria-hidden="true">+</span>{feature}</li>)}
                  </ul>
                  <p className="best-for"><span>Best for</span>{item.bestFor}</p>
                  <a className="button button-dark services-package-cta" href={`/?package=${encodeURIComponent(item.name)}#contact`}>
                    Ask about {item.name} <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
            <p className="package-note"><span aria-hidden="true">i</span> Fixed-scope packages include two consolidated revision rounds per phase. Domains, hosting, and paid licenses are billed directly.</p>
          </div>
        </section>

        <section className="services-next-step section-wrap" aria-label="Contact Iliminode">
          <div><p className="eyebrow">Have something specific in mind?</p><h2>Let’s make a plan.</h2></div>
          <a className="button button-primary" href="/#contact">Tell us about your project <span aria-hidden="true">↗</span></a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-main">
          <div className="footer-brand"><a className="wordmark wordmark-light" href="/"><img className="wordmark-logo" src="/iliminode_logo.svg" alt="" /><span>Iliminode</span></a><p>Design, build, and automate—<br />under one roof.</p></div>
          <div className="footer-location"><span className="footer-label">Based in</span><p>Kumasi, Ghana<br /><span>Remote-first · Worldwide</span></p></div>
          <div className="footer-contact"><span className="footer-label">Get in touch</span><a href="mailto:iliminode@gmail.com">iliminode@gmail.com</a><a href="https://www.iliminode.com">iliminode.com</a></div>
          <div className="footer-social"><span className="footer-label">Explore</span><a href="/">Home <span aria-hidden="true">↗</span></a><a href="/#contact">Contact <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} Iliminode. Built with intention.</span><a href="#main">Back to top ↑</a><span>Digital Product &amp; Creative Studio</span></div>
      </footer>
    </div>
  );
}

export default ServicesPage;
