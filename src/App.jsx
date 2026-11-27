import { useEffect, useState } from 'react';

const EMAIL = 'goyal.busi@gmail.com';
const MAP_LINK =
  'https://www.google.com/maps/search/?api=1&query=Kota%2C%20Rajasthan%2C%20India';

const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Recent work', href: '#work' },
  { label: 'Our approach', href: '#approach' },
  { label: 'Contact', href: '/contact.html' },
];

const services = [
  {
    number: '01',
    title: 'Process digitization',
    description:
      'Turn spreadsheets, handoffs, and repeat work into a calm operating system your team actually uses.',
    icon: 'layers',
    tone: 'lime',
  },
  {
    number: '02',
    title: 'Websites that work',
    description:
      'Brand-led websites that make the right first impression and make the next action obvious.',
    icon: 'spark',
    tone: 'violet',
  },
  {
    number: '03',
    title: 'Custom software',
    description:
      'Focused tools for the jobs off-the-shelf software was never designed to handle well.',
    icon: 'brackets',
    tone: 'gold',
  },
  {
    number: '04',
    title: 'Automation & intelligence',
    description:
      'Connect the pieces, remove the bottlenecks, and give your people more room for good decisions.',
    icon: 'pulse',
    tone: 'sky',
  },
];

const projects = [
  {
    name: 'QuizForge',
    url: 'https://quizforge.forgesoft.in',
    type: 'Learning platform',
    description:
      'A focused quiz experience that makes practice feel quick, clear, and a little more addictive.',
    metric: 'Fast feedback loops',
    accent: 'lime',
    visual: 'quiz',
  },
  {
    name: 'TypingForge',
    url: 'https://typingforge.forgesoft.in',
    type: 'Skill-building tool',
    description:
      'A responsive typing playground built around rhythm, progress, and the satisfaction of a cleaner score.',
    metric: 'Practice, measured',
    accent: 'violet',
    visual: 'typing',
  },
];

const testimonials = [
  {
    quote:
      'They took a messy process and gave us something our team could explain in one sentence. That is rare.',
    person: 'Operations lead',
    company: 'Education business, Jaipur',
  },
  {
    quote:
      'The new experience feels premium, but the real win is that customers now know exactly what to do next.',
    person: 'Founder',
    company: 'Consumer brand, Mumbai',
  },
  {
    quote:
      'Forgesoft brought the right amount of curiosity and the right amount of discipline. We shipped with confidence.',
    person: 'Product manager',
    company: 'Growing team, Bengaluru',
  },
];

const team = [
  { initials: 'AK', name: 'Aarav Kapoor', role: 'Product engineering', tone: 'lime' },
  { initials: 'MS', name: 'Meera Shah', role: 'Experience & brand', tone: 'violet' },
  { initials: 'RK', name: 'Rohan Kulkarni', role: 'Automation systems', tone: 'gold' },
  { initials: 'NI', name: 'Nisha Iyer', role: 'Delivery & partnerships', tone: 'sky' },
];

const classNames = (...values) => values.filter(Boolean).join(' ');

function Icon({ name, size = 20, strokeWidth = 1.7 }) {
  const paths = {
    arrow: (
      <>
        <path d="M4 12h15" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.75 5.25L19 10l-5.25 1.75L12 17l-1.75-5.25L5 10l5.25-1.75L12 3Z" />
        <path d="m19 16 .75 2.25L22 19l-2.25.75L19 22l-.75-2.25L16 19l2.25-.75L19 16Z" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
        <path d="m3.5 12.5 8.5 4.5 8.5-4.5" />
        <path d="m3.5 17.5 8.5 4.5 8.5-4.5" />
      </>
    ),
    brackets: (
      <>
        <path d="m8 5-5 7 5 7" />
        <path d="m16 5 5 7-5 7" />
        <path d="m14 3-4 18" />
      </>
    ),
    pulse: <path d="M3 12h4l2.1-6 4 12 2.1-6H21" />,
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="m18 6-12 12" />
      </>
    ),
    check: <path d="m5 12 4.5 4.5L19 7" />,
    pin: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7v5l3.5 2" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17" />
        <path d="M12 3.5c2.3 2.3 3.5 5.13 3.5 8.5s-1.2 6.2-3.5 8.5c-2.3-2.3-3.5-5.13-3.5-8.5s1.2-6.2 3.5-8.5Z" />
      </>
    ),
    external: (
      <>
        <path d="M14 5h5v5" />
        <path d="m19 5-8 8" />
        <path d="M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="icon"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
    >
      {paths[name] || paths.spark}
    </svg>
  );
}

function BrandMark({ compact = false }) {
  return (
    <span className={classNames('brand-mark', compact && 'brand-mark--compact')}>
      <span className="brand-mark__icon" aria-hidden="true">
        <svg viewBox="0 0 38 38" fill="none">
          <path d="M19 3.5 32.5 11v16L19 34.5 5.5 27V11L19 3.5Z" stroke="currentColor" strokeWidth="2" />
          <path d="m12 15.2 7-4 7 4v7.6l-7 4-7-4v-7.6Z" stroke="currentColor" strokeWidth="2" />
          <path d="M19 11.2v15.6M12 15.2l14 7.6M26 15.2l-14 7.6" stroke="currentColor" strokeWidth="1.35" opacity=".85" />
        </svg>
      </span>
      {!compact && (
        <span className="brand-mark__word">
          Forge<span>soft</span>
        </span>
      )}
    </span>
  );
}

function SiteHeader({ contactPage = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefix = contactPage ? '/' : '';

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 780) setOpen(false);
    };
    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={classNames('site-header', scrolled && 'site-header--scrolled')}>
      <div className="container site-header__inner">
        <a className="site-header__brand" href={contactPage ? '/' : '#top'} aria-label="Forgesoft home">
          <BrandMark />
        </a>
        <nav className={classNames('site-nav', open && 'site-nav--open')} aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href.startsWith('#') ? prefix + item.href : item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href={'mailto:' + EMAIL}>
            Start a project <Icon name="arrow" size={16} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div>
            <a className="site-header__brand" href="/" aria-label="Forgesoft home">
              <BrandMark />
            </a>
            <p className="site-footer__statement">
              Useful digital work for businesses ready to move with more clarity.
            </p>
          </div>
          <div className="site-footer__links">
            <div>
              <span className="footer-label">Explore</span>
              <a href="/#services">Services</a>
              <a href="/#work">Recent work</a>
              <a href="/#approach">Our approach</a>
            </div>
            <div>
              <span className="footer-label">Say hello</span>
              <a href={'mailto:' + EMAIL}>{EMAIL}</a>
              <a href={MAP_LINK} target="_blank" rel="noreferrer">
                Kota, Rajasthan
              </a>
              <a href="/contact.html">Contact page</a>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Forgesoft. Made in India.</span>
          <span className="footer-signal">
            <i aria-hidden="true" /> Available for good work
          </span>
        </div>
      </div>
    </footer>
  );
}

function SectionHeading({ eyebrow, title, copy, align = 'left' }) {
  return (
    <div className={'section-heading section-heading--' + align}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function HeroVisual() {
  const nodes = [
    { label: 'People', x: '11%', y: '16%', tone: 'lime' },
    { label: 'Data', x: '73%', y: '14%', tone: 'gold' },
    { label: 'Ideas', x: '6%', y: '70%', tone: 'violet' },
    { label: 'Systems', x: '76%', y: '69%', tone: 'sky' },
  ];

  return (
    <div className="hero-visual" aria-label="Abstract diagram of connected digital systems">
      <div className="hero-visual__halo hero-visual__halo--one" />
      <div className="hero-visual__halo hero-visual__halo--two" />
      <div className="hero-visual__star-field" aria-hidden="true" />
      <div className="hero-visual__floating-card hero-visual__floating-card--one" aria-hidden="true">
        <span>01</span>
        <strong>Shape</strong>
        <small>the system</small>
      </div>
      <div className="hero-visual__floating-card hero-visual__floating-card--two" aria-hidden="true">
        <span>02</span>
        <strong>Set it</strong>
        <small>in motion</small>
      </div>
      <svg className="hero-visual__traces" viewBox="0 0 600 520" aria-hidden="true">
        <path d="M106 100C180 150 173 187 270 228" />
        <path d="M493 92C410 130 425 183 332 228" />
        <path d="M69 382C168 341 176 312 270 280" />
        <path d="M501 382C424 342 422 311 330 280" />
        <path className="trace trace--gold" d="M270 228C285 219 316 219 332 228" />
        <path className="trace trace--gold" d="M270 280C285 290 316 290 330 280" />
      </svg>
      {nodes.map((node) => (
        <div
          className={classNames('hero-node', 'hero-node--' + node.tone)}
          key={node.label}
          style={{ left: node.x, top: node.y }}
        >
          <span className="hero-node__dot" />
          <span>{node.label}</span>
        </div>
      ))}
      <div className="hero-core">
        <div className="hero-core__ring">
          <BrandMark compact />
        </div>
        <span>Forgesoft</span>
        <small>Digital systems, forged</small>
      </div>
      <div className="hero-visual__caption">
        <span className="caption-dot" />
        <span>One clear system</span>
        <span className="caption-line" />
        <span>Many better moves</span>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__grid" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="hero-kicker">
            <span className="hero-kicker__seal">✦</span>
            Software &amp; digital systems from Kota
          </span>
          <h1>
            Make the next
            <span className="hero-title-accent"> useful thing.</span>
          </h1>
          <p className="hero__lede">
            Forgesoft helps ambitious businesses turn tangled work into clear digital experiences,
            resilient software, and processes that move at the speed of the people using them.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="/contact.html">
              Start a conversation <Icon name="arrow" size={18} />
            </a>
            <a className="text-link" href="#work">
              See recent work <Icon name="arrow" size={17} />
            </a>
          </div>
          <div className="hero__proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>AK</span>
              <span>MS</span>
              <span>RK</span>
              <span>+</span>
            </div>
            <p>
              A small, senior-minded team
              <br />
              for work with a bigger ambition.
            </p>
          </div>
        </div>
        <HeroVisual />
      </div>
      <div className="container hero__footnote">
        <span>Scroll to explore</span>
        <span className="hero__footnote-line" />
        <span className="hero__footnote-note">Kota → anywhere</span>
      </div>
    </section>
  );
}

function SignalRail() {
  const items = services.concat(services);
  return (
    <div className="signal-rail" aria-label="Forgesoft capabilities">
      <div className="signal-rail__track">
        {items.map((service, index) => (
          <span className="signal-rail__item" key={service.number + '-' + index}>
            <i className={'signal-rail__dot signal-rail__dot--' + service.tone} />
            {service.title}
          </span>
        ))}
      </div>
    </div>
  );
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="What we forge"
          title="Good software should lower the temperature."
          copy="The best digital work does not ask people to become more technical. It makes the work feel more natural."
        />
        <div className="services-grid">
          {services.map((service) => (
            <article className={'service-card service-card--' + service.tone} key={service.number}>
              <div className="service-card__top">
                <span className="service-card__number">{service.number}</span>
                <span className="service-card__icon">
                  <Icon name={service.icon} size={22} />
                </span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="service-card__rule" />
              <span className="service-card__link">
                Explore capability <Icon name="arrow" size={15} />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuizVisual() {
  return (
    <div className="product-screen product-screen--quiz">
      <div className="product-screen__topbar">
        <span className="product-screen__brand">Q<span>F</span></span>
        <span className="screen-pill">Daily practice</span>
        <span className="screen-menu">•••</span>
      </div>
      <div className="quiz-content">
        <span className="screen-overline">Question 07 / 10</span>
        <strong>Which idea fits<br />the pattern?</strong>
        <div className="quiz-progress"><i /></div>
        <div className="quiz-options">
          <span><b>A</b> Build slowly</span>
          <span className="quiz-option--active"><b>B</b> Learn quickly <em>✓</em></span>
          <span><b>C</b> Wait and see</span>
        </div>
      </div>
      <div className="screen-glow screen-glow--lime" />
    </div>
  );
}

function TypingVisual() {
  return (
    <div className="product-screen product-screen--typing">
      <div className="product-screen__topbar">
        <span className="product-screen__brand">T<span>F</span></span>
        <span className="screen-pill screen-pill--violet">Sprint mode</span>
        <span className="screen-menu">•••</span>
      </div>
      <div className="typing-content">
        <span className="screen-overline">Current streak <b>04</b></span>
        <div className="typing-stat"><strong>86</strong><span>wpm</span><small>+12% this week</small></div>
        <div className="typing-keys">
          {['A', 'S', 'D', 'F', 'J', 'K', 'L'].map((key, index) => (
            <span className={index === 3 ? 'key--active' : ''} key={key}>{key}</span>
          ))}
        </div>
      </div>
      <div className="screen-glow screen-glow--violet" />
    </div>
  );
}

function ProjectVisual({ project }) {
  return (
    <div className={'project-visual project-visual--' + project.visual}>
      <div className="project-visual__grid" aria-hidden="true" />
      {project.visual === 'quiz' ? <QuizVisual /> : <TypingVisual />}
      <div className="project-visual__badge">
        <span className="badge-pulse" />
        Live project
      </div>
    </div>
  );
}

function Projects() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % projects.length);
    }, 6200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="section work-section" id="work">
      <div className="container">
        <div className="work-section__header">
          <SectionHeading
            eyebrow="Recent work"
            title="Small launches. Real momentum."
            copy="A couple of projects from the forge — built to be useful on day one and ready to grow."
          />
          <div className="carousel-controls" aria-label="Project carousel controls">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => setActive((current) => (current - 1 + projects.length) % projects.length)}
            >
              <Icon name="arrow" size={18} />
            </button>
            <span><b>{String(active + 1).padStart(2, '0')}</b> / {String(projects.length).padStart(2, '0')}</span>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => setActive((current) => (current + 1) % projects.length)}
            >
              <Icon name="arrow" size={18} />
            </button>
            <span className="carousel-autoplay"><i /> Auto rotates</span>
          </div>
        </div>
        <article className={'project-feature project-feature--' + project.accent} key={project.name}>
          <div className="project-feature__copy">
            <span className="project-feature__type">{project.type}</span>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="project-feature__metric">
              <span className="metric-mark">✦</span>
              <span>{project.metric}</span>
            </div>
            <a className="button button--outline" href={project.url} target="_blank" rel="noreferrer">
              Open project <Icon name="external" size={16} />
            </a>
          </div>
          <ProjectVisual project={project} />
        </article>
        <div className="project-dots" aria-label="Select project">
          {projects.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-label={'Show ' + item.name}
              aria-current={index === active}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Approach() {
  const steps = [
    {
      title: 'Listen for the friction',
      copy: 'We start with the real work, the awkward bits, and the one thing you wish happened automatically.',
      icon: 'pulse',
    },
    {
      title: 'Find the clear shape',
      copy: 'We map what matters, remove the noise, and choose the smallest useful system to build first.',
      icon: 'spark',
    },
    {
      title: 'Forge and refine',
      copy: 'You see the work early. We build in short loops until the result feels obvious in your hands.',
      icon: 'brackets',
    },
    {
      title: 'Leave you stronger',
      copy: 'The outcome is yours: understandable, maintainable, and ready for the next chapter.',
      icon: 'check',
    },
  ];

  return (
    <section className="section approach-section" id="approach">
      <div className="container">
        <div className="approach-layout">
          <SectionHeading
            eyebrow="Our approach"
            title="Clarity is a feature."
            copy="Every project gets a point of view, a sensible pace, and enough room for the details that make people trust the result."
          />
          <div className="approach-signal">
            <span className="approach-signal__top">The Forgesoft loop</span>
            <strong>Listen → Shape → Ship → Learn</strong>
            <span className="approach-signal__line" />
            <span className="approach-signal__bottom">repeat only as much as useful</span>
          </div>
        </div>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article className="step-card" key={step.title}>
              <div className="step-card__top">
                <span className="step-card__index">0{index + 1}</span>
                <span className="step-card__icon"><Icon name={step.icon} size={19} /></span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const review = testimonials[active];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % testimonials.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="section proof-section">
      <div className="container">
        <div className="proof-card">
          <div className="proof-card__side">
            <span className="eyebrow">A little proof</span>
            <div className="proof-card__seal">✦</div>
            <span className="proof-card__side-note">Words from people<br />we have built with.</span>
          </div>
          <div className="proof-card__body" aria-live="polite">
            <span className="quote-mark">“</span>
            <blockquote>{review.quote}</blockquote>
            <div className="reviewer">
              <span className="reviewer__monogram">{review.person.charAt(0)}</span>
              <span>
                <strong>{review.person}</strong>
                <small>{review.company}</small>
              </span>
            </div>
            <div className="review-controls">
              <div className="review-dots">
                {testimonials.map((item, index) => (
                  <button
                    type="button"
                    key={item.company}
                    aria-label={'Show review ' + (index + 1)}
                    aria-current={active === index}
                    onClick={() => setActive(index)}
                  />
                ))}
              </div>
              <button
                className="review-next"
                type="button"
                onClick={() => setActive((current) => (current + 1) % testimonials.length)}
                aria-label="Next review"
              >
                <Icon name="arrow" size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="section team-section">
      <div className="container">
        <SectionHeading
          eyebrow="The people behind the work"
          title="Indian by instinct. Global by default."
          copy="A generalist team with a shared belief: good digital work should feel human before it feels impressive."
        />
        <div className="team-grid">
          {team.map((member) => (
            <article className={'team-card team-card--' + member.tone} key={member.name}>
              <div className="team-card__monogram">
                <span>{member.initials}</span>
                <i aria-hidden="true" />
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className="section location-section">
      <div className="container location-layout">
        <div className="location-copy">
          <span className="eyebrow">Where we are</span>
          <h2>Rooted in Kota.<br /><span>Ready for anywhere.</span></h2>
          <p>
            We are based in Kota, Rajasthan — a city with a lot of drive, a lot of learning, and
            more ambition than people give it credit for.
          </p>
          <a className="location-link" href={MAP_LINK} target="_blank" rel="noreferrer">
            <Icon name="pin" size={18} /> Open Kota on Google Maps <Icon name="external" size={15} />
          </a>
        </div>
        <div className="map-frame">
          <div className="map-frame__label"><span className="map-pulse" /> Kota, Rajasthan</div>
          <iframe
            title="Forgesoft location in Kota, Rajasthan"
            src="https://www.google.com/maps?q=Kota%2C%20Rajasthan%2C%20India&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="cta-band">
      <div className="cta-band__glow" aria-hidden="true" />
      <div className="container cta-band__inner">
        <div>
          <span className="eyebrow">Have a hard thing?</span>
          <h2>Let’s give it a<br /><em>better shape.</em></h2>
        </div>
        <div className="cta-band__action">
          <p>Tell us what feels harder than it should. We’ll take it from there.</p>
          <a className="button button--light" href="/contact.html">
            Start a conversation <Icon name="arrow" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <SignalRail />
        <Services />
        <Projects />
        <Approach />
        <Testimonials />
        <Team />
        <Location />
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get('name');
    const email = data.get('email');
    const company = data.get('company') || 'Not specified';
    const message = data.get('message');
    const subject = encodeURIComponent('New Forgesoft enquiry from ' + name);
    const body = encodeURIComponent(
      'Name: ' + name + '\nEmail: ' + email + '\nCompany: ' + company + '\n\nProject details:\n' + message,
    );
    setSent(true);
    window.location.href = 'mailto:' + EMAIL + '?subject=' + subject + '&body=' + body;
  };

  return (
    <>
      <SiteHeader contactPage />
      <main id="main-content">
        <section className="contact-hero">
          <div className="contact-hero__grid" aria-hidden="true" />
          <div className="container contact-hero__inner">
            <div className="contact-hero__copy">
              <span className="hero-kicker"><span className="hero-kicker__seal">✦</span> Contact Forgesoft</span>
              <h1>Tell us what feels harder than it should.</h1>
              <p>
                A new website, a useful tool, a process that needs untangling — bring the rough
                edges. We like starting there.
              </p>
              <div className="contact-meta">
                <a href={'mailto:' + EMAIL}><Icon name="mail" size={17} /> {EMAIL}</a>
                <span><Icon name="pin" size={17} /> Kota, Rajasthan, India</span>
                <span><Icon name="clock" size={17} /> Usually replies within 1–2 days</span>
              </div>
            </div>
            <div className="contact-hero__stamp" aria-hidden="true">
              <div className="stamp-ring stamp-ring--outer" />
              <div className="stamp-ring stamp-ring--inner" />
              <BrandMark compact />
              <span>Make<br />useful<br />things</span>
            </div>
          </div>
        </section>
        <section className="contact-section">
          <div className="container contact-layout">
            <div className="contact-form-wrap">
              <div className="form-heading">
                <span className="eyebrow">Start here</span>
                <h2>Give us the first draft.</h2>
                <p>No polished brief needed. A few honest lines are plenty.</p>
              </div>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>
                    Your name
                    <input name="name" type="text" placeholder="e.g. Priya Sharma" required />
                  </label>
                  <label>
                    Email address
                    <input name="email" type="email" placeholder="you@company.com" required />
                  </label>
                </div>
                <label>
                  Company or project
                  <input name="company" type="text" placeholder="What should we call it?" />
                </label>
                <label>
                  What are you thinking about?
                  <textarea name="message" rows="6" placeholder="We need help turning..." required />
                </label>
                <button className="button button--primary" type="submit">
                  {sent ? 'Opening your email app…' : 'Send the first note'} <Icon name="arrow" size={18} />
                </button>
                <p className="form-note">This opens your email app with the details filled in — no form data is stored here.</p>
              </form>
            </div>
            <aside className="contact-aside">
              <div className="aside-card aside-card--royal">
                <span className="eyebrow">What happens next</span>
                <ol>
                  <li><span>01</span><p>We read the note properly.</p></li>
                  <li><span>02</span><p>We reply with a useful next step.</p></li>
                  <li><span>03</span><p>We decide together if there’s a fit.</p></li>
                </ol>
              </div>
              <div className="aside-card">
                <span className="eyebrow">Prefer a direct line?</span>
                <h3>Write to the forge.</h3>
                <a className="aside-email" href={'mailto:' + EMAIL}>{EMAIL} <Icon name="arrow" size={16} /></a>
                <span className="aside-location"><Icon name="globe" size={17} /> Working across India and beyond</span>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function App() {
  const isContact = window.location.pathname.endsWith('/contact.html');

  useEffect(() => {
    document.documentElement.dataset.page = isContact ? 'contact' : 'home';
  }, [isContact]);

  return isContact ? <ContactPage /> : <HomePage />;
}

export default App;
