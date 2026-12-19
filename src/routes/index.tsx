import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus, Minus, Check, Menu, X, ArrowRight } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const image = (name: string) => `https://framerusercontent.com/images/${name}`;
const projects = [
  { name: 'Calligraphy', category: 'Visual identity · Reference project', src: image('435Y2jB1eodSavSi2qAUY33Pp8.png') },
  { name: 'Creative Direction', category: 'Visual inspiration · Reference project', src: image('P1ivmLoRrOWHTGje0YaMvW3aI.png') },
  { name: 'Intelligent Experiences', category: 'AI inspiration · Reference project', src: image('zoTyuUWvqOpq8dixp4MwNwsJMc.png') },
];
const services = [
  ['AI Automation Solutions', 'Practical AI solutions that help your business work smarter, simplify routine tasks, and make more time for meaningful work.'],
  ['Website Development', 'Intelligent websites that connect your business with customers through clear design and useful digital experiences.'],
  ['CRM / Dashboard', 'Customised business systems that bring customer information, operations, and useful insights into one clear view.'],
  ['Business Process Automation', 'Connected workflows that simplify day-to-day operations and reduce repetitive manual work across your business.'],
];
const steps = [
  ['Discovery', 'Understanding your business, your audience, and your goals to create a clear foundation for the project.'],
  ['Design', 'Exploring creative concepts and shaping a visual direction that speaks to your audience.'],
  ['Development', 'Bringing the approved direction to life with thoughtful details and a seamless experience.'],
  ['Launch', 'Preparing the final details, launching your project, and planning the next steps.'],
];
const faqs = [
  ['How long does a typical project take?', 'Every project is different. The timeline will be discussed once the scope, deliverables, and your goals are confirmed.'],
  ['What if I don’t know exactly what I need?', 'Start with your idea or challenge. A discovery conversation can help turn it into a clear project direction.'],
  ['Can I request just one service?', 'You can discuss a focused project or a combination of services to suit your needs.'],
  ['How do payments work?', 'Payment terms and milestones will be agreed before the project begins. Pricing details will be added here once confirmed.'],
  ['What if I need changes after a project ends?', 'Any ongoing support or additional work can be discussed as part of your project scope.'],
];
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'AI solutions — Satish Mohod' },
    { name: 'description', content: 'AI automation, intelligent websites, CRM dashboards, and customised business systems by Satish Mohod, backed by 38+ years of engineering and leadership experience in Indian Railways.' },
    { property: 'og:title', content: 'AI solutions — Satish Mohod' },
    { property: 'og:description', content: 'AI automation and customised business systems with Satish Mohod.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { property: 'og:image', content: image('P1ivmLoRrOWHTGje0YaMvW3aI.png') },
    { name: 'twitter:image', content: image('P1ivmLoRrOWHTGje0YaMvW3aI.png') },
  ] }),
  component: Index,
});
function Index() {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(1);
  const [selected, setSelected] = useState<number | null>(null);
  const [contact, setContact] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => setReady(true), []);
  const project = selected === null ? undefined : projects[selected];
  const contactButton = (label = 'Get in Touch') => <button className="pill" onClick={() => setContact(true)}><span className="dot" />{label}</button>;
  return <>
    <header className="site-header wrap">
      <a className="wordmark" href="#top" aria-label="Satish Mohod home">AI solutions</a>
      <nav className={mobileMenu ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {['Projects', 'Services', 'About', 'Pricing', 'FAQ'].map(label => <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setMobileMenu(false)}>[ &nbsp;{label}&nbsp; ]</a>)}
      </nav>
      {contactButton()}
      <button className="menu-toggle" aria-label={mobileMenu ? 'Close menu' : 'Open menu'} onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X size={22} /> : <Menu size={22} />}</button>
    </header>
    <main id="top" data-testid={ready ? 'studio-ready' : 'studio-loading'}>
      <section className="hero wrap">
        <h1>Solutions</h1>
        <div className="hero-bottom">
          <div className="stats">{[['38+', 'Years in Engineering'], ['Indian Railways', 'Leadership Experience'], ['Solopreneur', 'Personal Collaboration']].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
          <p>With <em>38+ years of engineering expertise</em> and leadership experience in <em>Indian Railways</em>, I now help businesses work smarter through <em>AI automation</em>, intelligent websites and customised business systems.</p>
        </div>
      </section>
      <section className="work-carousel" id="projects" aria-label="Featured work">
        <div className="work-track" style={{ transform: `translateX(calc(50vw - 21.35vw - ${active} * (42.7vw + 8px)))` }}>
          {projects.map((item, index) => <button className="work-card" key={item.name} onClick={() => setSelected(index)} aria-label={`View ${item.name} reference project`}>
            <img src={item.src} alt={`${item.name} monochrome design concept`} loading={index === 1 ? 'eager' : 'lazy'} fetchPriority={index === 1 ? 'high' : 'auto'} />
            {active === index && <span className="work-overlay"><strong>Our Work</strong><span>Click to see more</span></span>}
          </button>)}
        </div>
        <div className="carousel-controls"><button aria-label="Previous project" onClick={() => setActive((active + projects.length - 1) % projects.length)}><ChevronLeft size={22} /></button><button aria-label="Next project" onClick={() => setActive((active + 1) % projects.length)}><ChevronRight size={22} /></button></div>
      </section>
      <section className="section wrap" id="services">
        <SectionHeading label="01 Services" title="Not just technology — smarter work, clearer systems, and real impact." />
        <div className="service-list">{services.map(([title, description]) => <div className="service-row" key={title}><p>{description}</p><h3>{title}</h3></div>)}</div>
        <button className="wide-cta" onClick={() => setContact(true)}><span>Ready to Start?</span><span><i className="dot" />Get in Touch</span></button>
      </section>
      <section className="section wrap" id="features">
        <SectionHeading label="02 Features" title="More than just technology. A smarter way to run your business." align="right" />
        <div className="feature-grid">
          <div className="feature collaboration"><div><h3>Effortless<br />Collaboration</h3><p>Clear conversations and thoughtful updates, every step of the way.</p></div><div className="phone"><div className="phone-top">9:41 <span className="phone-island" /><span>••• ▰</span></div><div className="phone-chat"><span className="chat-name">Let’s create something.</span><p>Just saw the first draft — love this direction.</p><p>So glad you like it! Let’s bring it to life.</p><p>Excited to see what’s next.</p><p>Good ideas start with a conversation.</p></div></div></div>
          <div className="feature conversion"><span className="big-arrow"><ArrowUpRight strokeWidth={1} size={100} /></span><div><h3>Intelligent Digital Experiences</h3><p>Design and content that invite people to explore, connect, and take the next step.</p></div></div>
          <div className="feature timeline"><p>From the first idea to the final detail</p><strong>Made<br />with care.</strong></div>
          <div className="feature sales"><h3>Systems with Purpose</h3><div className="bar-chart">{[28, 43, 37, 61, 52, 76, 88].map((height, i) => <span key={i} style={{ height: `${height}%` }} />)}</div><p>Connected data and practical tools, built around your business goals.</p></div>
          <div className="feature presence"><h3>A Smarter<br />Business</h3><p>Practical automation. Clear information. Systems that work together.</p><div className="tags"><span>AI automation</span><span>Intelligent websites</span><span>CRM / Dashboard</span><span>Business systems</span></div></div>
        </div>
      </section>
      <section className="section wrap workflow" id="workflow"><div><span className="eyebrow">[03 Workflow]</span><h2>No guesswork, just a clear path from ideas <span className="muted">→ results.</span></h2></div><div className="step-list">{steps.map(([title, description], i) => <div className="step" key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></section>
      <div className="wrap"><button className="wide-cta contact-banner" onClick={() => setContact(true)}><span>Have a vision?<small>Let’s make a plan and turn your idea into something great.</small></span><span><i className="dot" />Get in Touch</span></button></div>
      <section className="about-section" id="about"><div className="wrap"><SectionHeading label="04 About" title="Engineering expertise. A new chapter. Smarter business." /><div className="about-image"><img src="/satish-mohod.jpg" alt="Satish Mohod" loading="lazy" /><span>Ideas come to life here.</span></div><div className="about-copy"><span className="eyebrow">A little about me</span><h3>I’m Satish Mohod, a solopreneur with 38+ years of engineering expertise and leadership experience in Indian Railways. Now, I help businesses <span className="muted">work smarter through AI.</span></h3></div><div className="about-bottom"><div><span className="eyebrow">[Focus]</span><strong>Less noise.<br />More meaning.</strong></div><div className="about-focus"><p>My focus is on <em>AI automation</em>, <em>intelligent websites</em>, and <em>customised business systems</em> — bringing an engineering mindset to the everyday challenges businesses face.</p><div className="focus-pillars"><span>AI Automation</span><span>Intelligent Websites</span><span>Customised Business Systems</span></div></div></div></div></section>
      <section className="section wrap"><SectionHeading label="05 Testimonials" title="Real stories. Meaningful partnerships. Your words, not ours." /><div className="testimonial-placeholder"><span className="quote-mark">“</span><p>A space for the people behind the projects.</p><span>Client feedback will be featured here once supplied.</span></div></section>
      <section className="section wrap" id="pricing"><SectionHeading label="06 Pricing" title="Flexible plans. Thoughtful work. Built around your goals." align="right" /><p className="pricing-note">Every project is unique. Scope, timing, and pricing are discussed together.</p><div className="pricing-grid"><div className="price-card"><h3>Ongoing Collaboration</h3><p>For AI solutions and business systems that evolve alongside your business.</p><strong className="price">Let’s discuss<span>your requirements</span></strong><span className="chip">What’s Included</span><ul>{['A scope tailored to your needs', 'Automation and development support', 'Regular project conversations', 'Clear priorities and next steps', 'A considered, collaborative process'].map(text => <li key={text}><Check size={14} />{text}</li>)}</ul>{contactButton('Discuss a Monthly Plan')}</div><div className="price-card"><h3>Per Project</h3><p>For a focused automation, an intelligent website, or a customised business system.</p><strong className="price">Made for you<span>A quote based on your project</span></strong><div className="project-price-columns"><div><span className="chip">What’s Included</span><ul>{['Defined scope and deliverables', 'A clear project timeline', 'One focused business objective', 'Thoughtful details and execution', 'Milestones and approvals'].map(text => <li key={text}><Check size={14} />{text}</li>)}</ul></div><div><span className="chip">Creative Possibilities</span><ul>{['AI Automation', 'Intelligent Website', 'CRM / Dashboard', 'Business Workflows'].map(text => <li key={text}>· &nbsp;{text}</li>)}</ul></div></div>{contactButton('Get a Custom Quote')}</div></div></section>
      <section className="section wrap faq-section" id="faq"><div><span className="eyebrow">[07 FAQ]</span><h2>Smarter decisions start with <span className="muted">clear answers.</span></h2></div><div className="faq-list">{faqs.map(([question, answer], i) => <div className="faq-item" key={question}><button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} aria-controls={`faq-answer-${i}`}>{question}{openFaq === i ? <Minus size={18} /> : <Plus size={18} />}</button><div id={`faq-answer-${i}`} hidden={openFaq !== i}><p>{answer}</p></div></div>)}</div></section>
      <section className="section wrap"><SectionHeading label="08 Perspectives" title="Ideas, inspiration, and a fresh creative perspective." /><div className="blog-grid">{[['NpQN8DY1JlgXXlrE2sdNuiGAZE.jpg','A practical approach to AI automation'],['XjIVn2dVak6Pm9xoaR5ZbFQ8BE.jpg','Connecting your business systems'],['fp5S7YUycHmDLFhl1967C0Eyp6M.jpg','Building an intelligent website']].map(([src,title]) => <article key={title}><img src={image(src ?? '')} alt="Reference creative editorial inspiration" loading="lazy" /><div><h3>{title}</h3><ArrowUpRight size={20} /></div><p>Topic preview · Reference imagery</p></article>)}</div></section>
    </main>
    <footer className="footer wrap"><div className="footer-nav"><a href="#top" className="wordmark">AI solutions</a><div>{['Projects','Services','About','Pricing','FAQ'].map(label => <a href={`#${label.toLowerCase()}`} key={label}>[ {label} ]</a>)}</div></div><button className="footer-title" onClick={() => setContact(true)}>Your next idea.<br /><span className="muted">Let’s build it right.</span><ArrowUpRight /></button><div className="footer-bottom"><span>© {new Date().getFullYear()} Satish Mohod</span><span><a href="tel:+919766203012">Mobile: 9766203012</a></span><a href="#top">Back to top <ArrowRight size={14} /></a></div></footer>
    <Dialog open={contact} onOpenChange={setContact}><DialogContent className="studio-dialog"><span className="eyebrow">[Let’s connect]</span><DialogTitle>Good things start with a conversation.</DialogTitle><DialogDescription>Speak with Satish Mohod about AI automation, an intelligent website, or a customised business system.</DialogDescription><div className="dialog-note"><span className="eyebrow">Mobile</span><a className="contact-number" href="tel:+919766203012">9766203012 <ArrowUpRight size={25} /></a><p>Tell me what you would like to simplify in your business.</p></div><a className="pill" href="tel:+919766203012"><span className="dot" />Call Satish</a></DialogContent></Dialog>
    <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent className="studio-dialog project-dialog"><DialogTitle>{project?.name}</DialogTitle><DialogDescription>{project?.category}. This image is from the supplied design reference, not a project by Satish Mohod.</DialogDescription>{project && <img src={project.src} alt={`${project.name} reference artwork`} />}</DialogContent></Dialog>
  </>;
}
function SectionHeading({ label, title, align = 'left' }: { label: string; title: string; align?: 'left' | 'right' }) {
  return <div className={`section-heading ${align}`}><span className="eyebrow">[{label}]</span><h2>{title}</h2></div>;
}
