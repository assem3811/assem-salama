import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import Icon from './components/Icon.jsx';
import { ar } from './i18n/ar.js';
import { en } from './i18n/en.js';
import { brand, experience, inquiryServices, navigation, processSteps, projects, services, technologyGroups } from './data/site.js';

const contactSubject = 'Project inquiry for 3asemTech';
// Fill these values from your EmailJS dashboard before enabling delivery.
const EMAILJS_CONFIG = {
  serviceId: 'service_yytlwfr',
  templateId: 'template_8m05x28',
  publicKey: '9VI1vwXpegDJqxTt-',
};

function Wordmark() {
  return <a className="brand" href="#home" aria-label="3asemTech home"><span className="brand-mark">3<span>T</span></span><span className="brand-name">3asem<span>Tech</span></span></a>;
}

function NetworkArtwork() {
  return <div className="network-art" aria-label="Illustration of an application connected to APIs, AI, and business systems">
    <div className="art-grid" />
    <svg className="network-lines" viewBox="0 0 600 520" fill="none" aria-hidden="true">
      <path d="M298 252 148 125M310 247 457 122M293 277 141 380M318 279 464 379M300 235V92M300 302v119"/>
      <path className="line-dash" d="M148 125 457 122M141 380l323-1M148 125l-7 255M457 122l7 257"/>
      <circle cx="148" cy="125" r="4"/><circle cx="457" cy="122" r="4"/><circle cx="141" cy="380" r="4"/><circle cx="464" cy="379" r="4"/><circle cx="300" cy="92" r="4"/><circle cx="300" cy="421" r="4"/>
    </svg>
    <div className="art-node node-api"><span className="node-icon"><Icon name="code" size={16}/></span><span><b>API layer</b><small>Connected services</small></span><i className="node-signal"/></div>
    <div className="art-node node-ai"><span className="node-icon"><Icon name="spark" size={17}/></span><span><b>AI assistant</b><small>Knowledge & context</small></span><i className="node-signal"/></div>
    <div className="art-node node-ops"><span className="node-icon"><Icon name="layers" size={16}/></span><span><b>Business systems</b><small>Workflows & data</small></span><i className="node-signal"/></div>
    <div className="art-node node-cloud"><span className="node-icon"><Icon name="network" size={16}/></span><span><b>Integrations</b><small>Systems in sync</small></span><i className="node-signal"/></div>
    <div className="art-node node-data"><span className="node-icon"><Icon name="bot" size={16}/></span><span><b>Automation</b><small>Less repetitive work</small></span><i className="node-signal"/></div>
    <div className="core-app">
      <div className="core-top"><span className="window-dots"><i/><i/><i/></span><span>BUSINESS APP</span><Icon name="arrow" size={13}/></div>
      <div className="core-body"><div className="core-rail"><b>3T</b><i/><i/><i/><i/></div><div className="core-content"><small>OVERVIEW / 01</small><strong>One connected<br/>digital experience.</strong><span className="core-data"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></span><div className="core-footer"><span/><span/><span/></div></div></div>
      <div className="core-status"><i/> SYSTEMS CONNECTED <span>01—05</span></div>
    </div>
    <span className="art-note note-left">ENGINEERED AROUND YOUR BUSINESS</span><span className="art-note note-right">SYSTEM / 3T-001</span>
  </div>;
}

function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActive(current.target.id);
    }, { rootMargin: '-25% 0px -65% 0px', threshold: [0, .2, .5] });
    navigation.forEach(({ href }) => { const section = document.querySelector(href); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return <header className="site-header"><div className="nav-wrap container">
    <Wordmark />
    <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">{navigation.map(item => <a key={item.href} className={active === item.href.slice(1) ? 'active' : ''} href={item.href} onClick={closeMenu}>{item.label}</a>)}</nav>
    <div className="nav-actions"><button className="icon-button theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17}/></button><a className="button button-nav" href="#contact">Start a Project <Icon name="arrow" size={14}/></a><button className="icon-button mobile-toggle" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} size={20}/></button></div>
  </div></header>;
}

function Hero() {
  return <section className="hero-section container" id="home"><div className="hero-copy">
    <div className="eyebrow"><span className="eyebrow-rule"/> SOFTWARE ENGINEERING <i/> BUSINESS SOLUTIONS <i/> AI</div>
    <h1>{en.hero.headline[0]}<br className="desktop-break"/> {en.hero.headline[1]}<br className="desktop-break"/> <span>{en.hero.headline[2]}</span></h1>
    <p className="hero-description">{en.hero.description}</p>
    <div className="hero-ctas"><a className="button button-primary" href="#contact">{en.cta.startProject} <Icon name="arrowRight" size={16}/></a><a className="button button-secondary" href="#projects">{en.cta.exploreWork} <span className="play-arrow">↘</span></a></div>
    <div className="hero-meta"><span className="availability"><i/> {brand.availability}</span><span className="meta-divider"/><span className="location-meta"><Icon name="globe" size={14}/> Egypt <span className="location-sep">·</span> International inquiries welcome</span></div>
    <div className="core-stack-note"><span>CORE STACK</span>{['Java', 'Spring Boot', 'Node.js', 'React.js'].map(tech => <span className="stack-chip" key={tech}>{tech}</span>)}</div>
  </div><div className="hero-visual-wrap"><NetworkArtwork /></div></section>;
}

function About() {
  return <section className="section about-section scroll-reveal" id="about"><div className="container">
    <div className="section-heading"><div><span className="section-index">01 <i/> ABOUT</span><h2>Engineering Experience.<br/><span>Business-Oriented Thinking.</span></h2></div><p>Good engineering is more than clean code. It’s choosing the right solution for the problem a business actually has.</p></div>
    <div className="about-grid"><div className="about-photo-wrap"><div className="about-photo-grid"/><img className="about-photo" src={`${import.meta.env.BASE_URL}profile-pic.png`} alt="Assem Salama, founder of 3asemTech" loading="lazy"/><span className="photo-caption">THE ENGINEER BEHIND 3ASEMTECH <i>✳</i></span><div className="photo-index">PROFILE / 001</div></div>
      <div className="about-copy"><p className="about-lead">I’m a Software Engineer with <strong>3+ years of professional experience</strong> across corporate environments and software development companies.</p><p>My focus is building practical, scalable, and maintainable software solutions that solve real-world business challenges.</p><p>With experience across backend and frontend development, I work with technologies such as <strong>Spring Boot, Node.js, and React.js</strong> to build modern web applications and integrated digital systems.</p><p>Beyond traditional software development, I’m passionate about leveraging AI to transform how businesses operate — from intelligent agents and RAG-powered knowledge assistants to workflow automation and CRM integrations.</p>
        <div className="principles"><span><i>01</i> Solve the actual problem</span><span><i>02</i> Build for maintainability</span><span><i>03</i> Keep business value in view</span></div>
        <div className="about-actions">
          <a className="text-link" href="#experience">Explore my experience <Icon name="arrowRight" size={15}/></a>
          <a className="text-link" href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer">View résumé <Icon name="arrowUpRight" size={15}/></a>
        </div>
      </div>
    </div>
    <div className="experience-block" id="experience"><div className="experience-heading"><span className="section-index">CAREER TIMELINE</span><span className="experience-caption">Selected professional experience</span></div><div className="experience-list">{experience.map((item, index) => <article className="experience-row" key={item.company}><div className="experience-date"><span>{item.dates}</span><i className={index === 0 ? 'is-current' : ''}/></div><div className="experience-detail"><h3>{item.role}</h3><div className="experience-company">{item.company}<span>·</span><small>{item.place}</small></div><p>{item.summary}</p></div></article>)}</div></div>
  </div></section>;
}

function Services() {
  const icons = { engineering: 'code', commerce: 'cart', ai: 'spark' };
  return <section className="section services-section scroll-reveal" id="services"><div className="container"><div className="section-heading"><div><span className="section-index">02 <i/> SERVICES</span><h2>Technology solutions<br/><span>built around your business.</span></h2></div><p>From custom software development to intelligent business automation, I help turn technical challenges into practical digital solutions.</p></div>
    <div className="services-grid">{services.map((service) => <article className={`service-card service-${service.key}`} key={service.number}><div className="service-card-top"><span className="service-number">{service.number} / 03</span><span className="service-icon"><Icon name={icons[service.key]} size={21}/></span></div><h3>{service.title}</h3><p>{service.description}</p><div className="service-list">{service.items.map(item => <span key={item}><Icon name="check" size={13}/>{item}</span>)}</div><a href="#contact" onClick={() => window.dispatchEvent(new CustomEvent('3asemtech:service', { detail: service.title }))} className="service-link">Discuss this service <Icon name="arrowRight" size={15}/></a></article>)}</div>
  </div></section>;
}

function Projects() {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const openDetails = project => { setSelected(project); dialog.current?.showModal(); };
  const closeDetails = () => { dialog.current?.close(); setSelected(null); };
  return <section className="section projects-section scroll-reveal" id="projects"><div className="container"><div className="section-heading"><div><span className="section-index">03 <i/> SELECTED WORK</span><h2>Turning ideas into<br/><span>working solutions.</span></h2></div><p>A selection of software implementations and client work, shared with care for what can be verified.</p></div>
    <div className="project-grid">{projects.map(project => <article className="project-card" key={project.id}><a className="project-art-button project-image-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name} website`}><img src={`${import.meta.env.BASE_URL}farahstore-screenshot.png`} alt="Screenshot of Farah Store's live online shop showing its product catalog and filters" loading="lazy"/><span className="screenshot-caption">LIVE STORE · VISIT WEBSITE <Icon name="arrowUpRight" size={14}/></span></a><div className="project-meta"><span className="project-category"><i/> {project.category}</span><span className="project-number">PROJECT / 001</span></div><div className="project-title-row"><div><h3>{project.name}</h3><p>{project.description}</p></div><button className="project-detail-button" onClick={() => openDetails(project)} aria-label={`View details for ${project.name}`}><Icon name="arrow" size={17}/></button></div><div className="project-tags">{project.technologies.map(tag => <span key={tag}>{tag}</span>)}</div><a className="project-live-link" href={project.url} target="_blank" rel="noreferrer">Visit the live store <Icon name="arrowUpRight" size={14}/></a></article>)}</div>
    <div className="project-note"><span className="note-icon"><Icon name="spark" size={16}/></span><p><strong>Work is shared selectively.</strong> AI experiments will appear here once implemented and ready to demonstrate.</p><a href="#contact">Have a project in mind? <Icon name="arrowRight" size={14}/></a></div>
  </div><dialog ref={dialog} className="project-dialog" onClick={event => { if (event.target === dialog.current) closeDetails(); }}><div className="dialog-top"><span className="eyebrow">CLIENT PROJECT / CASE OVERVIEW</span><button className="icon-button" onClick={closeDetails} aria-label="Close project details"><Icon name="close" size={19}/></button></div>{selected && <><h2>{selected.name}</h2><p>{selected.details}</p><div className="project-tags">{selected.technologies.map(tag => <span key={tag}>{tag}</span>)}</div><a className="button button-secondary" href={selected.url} target="_blank" rel="noreferrer">View the live store <Icon name="arrowUpRight" size={15}/></a><a className="button button-primary" href="#contact" onClick={closeDetails}>Discuss a similar project <Icon name="arrowRight" size={15}/></a></>}</dialog></section>;
}

function Technology() {
  return <section className="section tech-section scroll-reveal" id="technology"><div className="container tech-layout"><div className="tech-intro"><span className="section-index">04 <i/> TECHNOLOGY</span><h2>Technologies behind<br/><span>the solutions.</span></h2><p>A focused stack for building connected, maintainable software. Additional categories are kept configurable as the toolkit grows.</p><div className="confirmed-note"><i/> Core technologies confirmed</div></div><div className="tech-groups">{technologyGroups.filter(group => group.items.length).map((group, index) => <div className="tech-group" key={group.name}><div className="tech-group-heading"><span>0{index + 1}</span><h3>{group.name}</h3></div><div className="tech-pills">{group.items.map((item, itemIndex) => <span className={['tech-blue','tech-violet','tech-cyan'][itemIndex % 3]} key={item}>{item}</span>)}</div></div>)}</div></div></section>;
}

function Process() {
  return <section className="section process-section scroll-reveal" id="process"><div className="container"><div className="section-heading"><div><span className="section-index">05 <i/> THE APPROACH</span><h2>From business challenge<br/><span>to real solution.</span></h2></div><p>A clear, collaborative path from the first conversation through delivery and the next iteration.</p></div><div className="process-grid">{processSteps.map(([number, title, text], index) => <article className="process-step" key={number}><div className="process-top"><span>{number}</span><i className={index === processSteps.length - 1 ? 'last-step' : ''}/></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}

function WhySection() {
  const points = [
    ['Experience across settings', 'Professional experience in corporate teams and software development companies.'],
    ['Backend and frontend', 'Work across Spring Boot, Node.js, and React.js to connect systems and user experiences.'],
    ['Business-minded engineering', 'Start from the operational need, then shape a practical technical response.'],
    ['Practical AI exploration', 'Bring a learning mindset to AI and automation opportunities, without promising unproven outcomes.'],
  ];
  return <section className="section why-section scroll-reveal"><div className="container why-layout"><div className="why-copy"><span className="section-index">06 <i/> WHY 3ASEMTECH</span><h2>More than code.<br/><span>A partner in solving problems.</span></h2><p>Clear conversations, thoughtful engineering, and solutions built around how your business works.</p><a className="button button-secondary" href="#contact">Let’s talk about your project <Icon name="arrowRight" size={15}/></a></div><div className="why-grid">{points.map(([title, text], index) => <article className="why-card" key={title}><span>0{index + 1}</span><Icon name={['network','layers','code','spark'][index]} size={19}/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}

function Education() {
  return <section className="education-band"><div className="container education-inner"><span className="section-index">EDUCATION</span><div><h2>Alexandria University</h2><p>Bachelor of Computer and Communication Engineering <i/> 2017—2022</p></div><span className="education-city"><Icon name="pin" size={14}/> Alexandria, Egypt</span></div></section>;
}

function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');
  const [serviceFromHash, setServiceFromHash] = useState('');
  useEffect(() => {
    const syncService = event => { if (event.detail) setServiceFromHash(event.detail); };
    window.addEventListener('3asemtech:service', syncService); return () => window.removeEventListener('3asemtech:service', syncService);
  }, []);
  const handleSubmit = async event => {
    event.preventDefault();
    setError('');
    setIsSent(false);
    const form = event.currentTarget;
    const data = new FormData(event.currentTarget);
    // Silent honeypot: bots that fill this field are ignored.
    if (data.get('website')) return;
    const templateParams = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      company: String(data.get('company') || '').trim() || 'Not provided',
      service: String(data.get('service') || ''),
      budget: String(data.get('budget') || '').trim() || 'Not provided',
      message: String(data.get('message') || '').trim(),
      subject: contactSubject,
      reply_to: String(data.get('email') || '').trim(),
    };

    if (!templateParams.name || !templateParams.email || !templateParams.service || !templateParams.message) {
      setError('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(templateParams.email)) {
      setError('Enter a valid email address so I can reply.');
      return;
    }
    if (Object.values(EMAILJS_CONFIG).some(value => value.startsWith('YOUR_'))) {
      setError('Email delivery is not configured yet. Please email me directly or add the EmailJS IDs in src/App.jsx.');
      return;
    }

    setIsSending(true);
    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams,
        { publicKey: EMAILJS_CONFIG.publicKey },
      );
      setIsSent(true);
      form.reset();
      setServiceFromHash('');
    } catch (sendError) {
      console.error('EmailJS failed to send the project inquiry:', sendError);
      setError('Your message could not be sent. Please try again or email me directly.');
    } finally {
      setIsSending(false);
    }
  };
  return <section className="section contact-section scroll-reveal" id="contact"><div className="container contact-layout"><div className="contact-intro"><span className="section-index">07 <i/> CONTACT</span><h2>Let’s build something<br/><span>that makes a difference.</span></h2><p>Have an idea, a business challenge, or an existing process that needs improvement? Let’s discuss how software engineering, intelligent automation, and AI can help turn your vision into a practical solution.</p><div className="contact-direct"><span className="direct-icon"><Icon name="mail" size={17}/></span><span><small>DIRECT EMAIL</small><a href={`mailto:${brand.email}`}>{brand.email} <Icon name="arrow" size={13}/></a></span></div>{brand.whatsappNumber && <a className="whatsapp-link" href={`https://wa.me/${brand.whatsappNumber}`} target="_blank" rel="noreferrer">Continue on WhatsApp <Icon name="arrow" size={14}/></a>}</div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-heading"><h3>Tell me about your project.</h3><p>Fields marked * are required.</p></div>
        <label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex="-1" autoComplete="off"/></label>
        <div className="form-row"><label>Full Name *<input name="name" placeholder="Your name" autoComplete="name" required maxLength="120"/></label><label>Email Address *<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required maxLength="180"/></label></div>
        <div className="form-row"><label>Company / Business<input name="company" placeholder="Optional" autoComplete="organization" maxLength="140"/></label><label>Interested Service *<select name="service" value={serviceFromHash} onChange={event => setServiceFromHash(event.target.value)} required><option value="" disabled>Select a service</option>{inquiryServices.map(option => <option key={option}>{option}</option>)}</select></label></div>
        <label>Project Budget <span className="optional">OPTIONAL</span><select name="budget" defaultValue=""><option value="">Prefer not to say</option><option>Under $1,000 USD</option><option>$1,000–$5,000 USD</option><option>$5,000–$15,000 USD</option><option>$15,000+ USD</option></select></label>
        <label>Project Description *<textarea name="message" placeholder="What are you looking to build or improve?" rows="4" required minLength="12" maxLength="4000"/></label>
        {error && <p className="form-message form-error" role="alert">{error}</p>}
        {isSent && <p className="form-message form-info" role="status">Thanks — your inquiry was sent. I’ll get back to you soon.</p>}
        <button className="button button-primary submit-button" type="submit" disabled={isSending}>{isSending ? 'Sending…' : <>{en.cta.sendInquiry} <Icon name="arrowRight" size={15}/></>}</button>
        <p className="form-note">Add your EmailJS service ID, template ID, and public key to enable delivery.</p>
      </form>
    </div></section>;
}

function Footer() {
  const social = [
    ['LinkedIn', brand.linkedin], ['GitHub', brand.github], ['Email', `mailto:${brand.email}`],
    ...(brand.whatsappNumber ? [['WhatsApp', `https://wa.me/${brand.whatsappNumber}`]] : []),
  ];
  return <footer className="site-footer"><div className="container footer-main"><div className="footer-brand"><Wordmark/><p>{brand.tagline}</p></div><nav className="footer-nav" aria-label="Footer navigation">{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav><div className="footer-socials">{social.map(([label, href]) => <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{label} <Icon name="arrow" size={12}/></a>)}</div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} 3asemTech. All rights reserved.</span><span>{brand.location} <i/> Engineering with intention.</span><a href="#home" className="back-top">Back to top ↑</a></div></footer>;
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('3asemtech-theme') || 'dark');
  useEffect(() => { document.documentElement.dataset.theme = theme; document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#090909' : '#FAFAFA'); localStorage.setItem('3asemtech-theme', theme); }, [theme]);
  useEffect(() => { document.documentElement.lang = en.lang; document.documentElement.dir = ar.ready ? ar.dir : en.dir; }, []);
  useEffect(() => {
    document.documentElement.classList.add('has-js');
    const elements = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .08 });
    elements.forEach(element => observer.observe(element));
    return () => { observer.disconnect(); document.documentElement.classList.remove('has-js'); };
  }, []);
  return <div className="site-shell"><a className="skip-link" href="#main-content">Skip to content</a><Header theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}/><main id="main-content"><Hero/><div className="trust-line"><div className="container"><span>ENGINEERED FOR</span><i/> Growing businesses <i/> Digital products <i/> Connected operations <i/> Practical AI</div></div><About/><Services/><Projects/><Technology/><Process/><WhySection/><Education/><Contact/></main><Footer/></div>;
}
