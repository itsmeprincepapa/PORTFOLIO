import { useEffect, useState } from 'react';
import './App.css';

const projects = [
  {
    number: '01', name: 'GALSEN SHOES', category: 'E-commerce', image: '/images/project-1.jpg',
    description: 'Une boutique e-commerce de chaussures pensée pour le marché sénégalais, avec un espace client et une interface d’administration.',
    details: ['Catalogue, recherche et filtres par catégories', 'Gestion des tailles, couleurs, produits et stocks', 'Panier, commandes et suivi des commandes', 'Paiement Xaalis en mode test', 'Gestion des rôles et assistant vocal connecté aux données'],
    stack: ['React', 'NestJS', 'TypeScript', 'MySQL', 'Tailwind CSS'], demo: 'https://galsen-shoes.vercel.app/', github: 'https://github.com/itsmeprincepapa/GALSEN-SHOES'
  },
  {
    number: '02', name: 'AUTO-ÉCOLE', category: 'Gestion & réservation', image: '/images/project-2.jpg',
    description: 'Une plateforme de gestion d’auto-école qui facilite l’organisation des leçons et le suivi des élèves.',
    details: ['Réservation de leçons selon les disponibilités', 'Espaces dédiés aux élèves, moniteurs et responsables', 'Gestion des horaires, véhicules et rendez-vous', 'Suivi des compétences et évaluations de conduite', 'Contrôle des réservations simultanées et des heures de conduite'],
    stack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Tailwind CSS'], demo: 'https://autoecole-rdv-1.onrender.com', github: 'https://github.com/itsmeprincepapa/autoecole-rdv'
  },
  {
    number: '03', name: 'STOCK MANAGER', category: 'Gestion commerciale', image: '/images/project-3.jpg',
    description: 'Une application de gestion de stock et de ventes destinée aux petites boutiques.',
    details: ['Gestion des produits, catégories et niveaux de stock', 'Enregistrement des ventes et historique des mouvements', 'Annulation de vente avec restauration du stock', 'Tableau de bord, chiffre d’affaires et meilleures ventes', 'Accès distincts pour le gérant et le vendeur'],
    stack: ['React', 'NestJS', 'TypeScript', 'MySQL', 'Tailwind CSS'], demo: 'https://stock-manager-1-dbj6.onrender.com', github: 'https://github.com/itsmeprincepapa/stock-manager'
  },
  {
    number: '04', name: 'SEN-EVALU', category: 'Éducation & évaluation', image: '/images/project-4.jpg',
    description: 'Une plateforme d’évaluations en ligne permettant aux établissements, enseignants et étudiants de travailler dans un même environnement.',
    details: ['Gestion multi-établissements, classes et enseignants', 'Création et partage d’évaluations en ligne', 'Suivi des étudiants pendant les épreuves en temps réel', 'Correction, publication des notes et notifications', 'Export des résultats'],
    stack: ['React', 'NestJS', 'TypeScript', 'Base de données', 'Temps réel'], demo: 'https://sen-evalu.onrender.com', github: 'https://github.com/itsmeprincepapa/sen-evalu'
  }
];

const skillGroups = [
  { title: 'Frontend', icon: '◈', skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Bootstrap'] },
  { title: 'Backend', icon: '⌘', skills: ['Node.js', 'NestJS', 'Express.js'] },
  { title: 'Langages', icon: '</>', skills: ['Java', 'PHP', 'Python', 'C'] },
  { title: 'Bases de données', icon: '▤', skills: ['MySQL'] },
  { title: 'Data', icon: '⌁', skills: ['Pandas', 'NumPy'] },
  { title: 'Outils de développement', icon: '⚙', skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Swagger'] },
  { title: 'Bureautique', icon: '▦', skills: ['Microsoft Word', 'Microsoft Excel'] },
  { title: 'Centres d’intérêt', icon: '✧', skills: ['Intelligence artificielle', 'Machine Learning', 'Génie logiciel'] },
];

function Icon({ children, className = '' }) { return <span aria-hidden="true" className={`icon ${className}`}>{children}</span>; }
function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading reveal"><span className="eyebrow"><i />{eyebrow}<i /></span><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);
  const closeMenu = () => setMenuOpen(false);
  return <div className="site-shell">
    <div className="scroll-progress" style={{ width: scrolled ? `${Math.min(100, (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100)}%` : '0%' }} />
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="site-header">
      <a className="brand" href="#accueil" onClick={closeMenu}><span className="brand-mark">PM</span><span><b>Papa Mbacké Ndiaye</b><small>Développeur Web Full Stack</small></span></a>
      <button className="menu-toggle" aria-label="Ouvrir le menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/><span/></button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {[['Accueil','#accueil'],['Projets','#projets'],['Compétences','#competences'],['Parcours','#parcours'],['Contact','#contact']].map(([label,href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
      </nav>
      <a className="btn btn-outline header-cv" href="/CV_Papa_Mbacke_Ndiaye.pdf" download><Icon>↓</Icon> Télécharger CV</a>
    </header>

    <main>
      <section className="hero section-wrap" id="accueil">
        <div className="hero-copy">
          <div className="availability"><span className="pulse-dot"/> Disponible pour opportunités</div>
          <p className="hero-kicker">DÉVELOPPEMENT WEB · DAKAR, SÉNÉGAL</p>
          <h1>Je transforme les idées <span className="gradient-text">en expériences numériques.</span></h1>
          <h2>Développement Web Full Stack.</h2>
          <p className="hero-description">Conception et développement d’applications web modernes, performantes et évolutives, du frontend au backend.</p>
          <div className="hero-tech"><span>⚛ React</span><span>◉ NestJS</span><span>TS TypeScript</span><span>♧ MySQL</span></div>
          <div className="hero-actions"><a className="btn btn-primary" href="#projets">Explorer mes projets <span>↗</span></a><a className="btn btn-outline" href="/CV_Papa_Mbacke_Ndiaye.pdf" download><Icon>↓</Icon> Télécharger mon CV</a></div>
          <div className="social-links"><a href="https://github.com/itsmeprincepapa/" target="_blank" rel="noreferrer" aria-label="GitHub">⌘</a><a href="https://www.linkedin.com/in/papa-mbacke-ndiaye-97a1443a1" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a><a href="mailto:pmbacke73@gmail.com" aria-label="E-mail">✉</a></div>
        </div>
        <div className="hero-visual" aria-label="Illustration des technologies de développement">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
          <div className="tech-float tech-react">⚛<small>React</small></div><div className="tech-float tech-nest">◉<small>NestJS</small></div><div className="tech-float tech-ts">TS</div><div className="tech-float tech-db">♧<small>MySQL</small></div><div className="tech-float tech-tail">≈</div>
          <div className="laptop"><div className="laptop-screen"><span>&lt;/&gt;</span></div><div className="laptop-base"/></div><div className="platform-glow"/>
          <div className="visual-caption"><span className="caption-line"/> FULL STACK DEVELOPER <span className="caption-line"/></div>
        </div>
      </section>

      <div className="tech-marquee" aria-label="Technologies"><div className="marquee-track">{['HTML','CSS','JavaScript','TypeScript','React','Tailwind CSS','NestJS','Node.js','MySQL','Git & GitHub','HTML','CSS','JavaScript','TypeScript','React','Tailwind CSS','NestJS','Node.js','MySQL','Git & GitHub'].map((s,i)=><span key={i}>{s}<b>✦</b></span>)}</div></div>

      <section className="section-wrap projects-section" id="projets">
        <SectionHeading eyebrow="MES RÉALISATIONS" title="Des projets concrets, des solutions utiles." description="Quatre projets qui illustrent différentes facettes du développement web Full Stack."/>
        <div className="projects-grid">{projects.map(project => <article className="project-card reveal" key={project.number}>
          <div className="project-image-wrap"><img src={project.image} alt={`Capture du projet ${project.name}`} className="project-image"/><span className="project-number">{project.number}</span><span className="project-category">{project.category}</span></div>
          <div className="project-content"><div className="project-title-row"><h3>{project.name}</h3><span className="project-arrow">↗</span></div><p>{project.description}</p><ul className="project-details">{project.details.map(item=><li key={item}>{item}</li>)}</ul><div className="chips">{project.stack.map(item=><span className="chip" key={item}>{item}</span>)}</div><div className="project-links"><a className="btn btn-small btn-primary" href={project.demo} target="_blank" rel="noreferrer">Voir la démo ↗</a><a className="btn btn-small btn-outline" href={project.github} target="_blank" rel="noreferrer">⌘ GitHub</a></div></div>
        </article>)}</div>
      </section>

      <section className="section-wrap skills-section" id="competences">
        <SectionHeading eyebrow="BOÎTE À OUTILS" title="Les technologies que je mobilise." description="Un ensemble de compétences pour concevoir et développer des applications de bout en bout."/>
        <div className="skills-grid">{skillGroups.map(group=><article className="skill-card reveal" key={group.title}><div className="skill-icon">{group.icon}</div><h3>{group.title}</h3><div className="chips">{group.skills.map(skill=><span className="chip" key={skill}>{skill}</span>)}</div></article>)}</div>
      </section>

      <section className="section-wrap journey-section" id="parcours">
        <SectionHeading eyebrow="MON PARCOURS" title="Apprendre, pratiquer, progresser." description="Formation et expérience professionnelle."/>
        <div className="journey-grid"><div className="timeline-panel reveal"><div className="panel-title"><span>✧</span><div><small>FORMATION & EXPÉRIENCE</small><h3>Mon parcours</h3></div></div>
          <div className="timeline"><article className="timeline-item"><span className="timeline-dot"/><time>Formation</time><h4>Licence 2 — Informatique et développement d’applications (LIDA)</h4><p>Université numérique Cheikh Hamidou Kane (UN-CHK)</p><span className="status-tag">L2 validée</span></article>
          <article className="timeline-item"><span className="timeline-dot"/><time>Formation</time><h4>Licence 2 — Génie informatique</h4><p>Univers Professionnel (UNIPRO)</p><span className="status-tag">L2 validée</span></article>
          <article className="timeline-item"><span className="timeline-dot"/><time>Août – septembre 2026 · 1 mois</time><h4>Stage en développement Web Full Stack</h4><p>AiglixLab</p><p className="timeline-description">Participation au développement d’une application e-commerce avec React, NestJS, Tailwind CSS, MySQL et GitHub.</p></article></div>
        </div>
        <div className="cv-panel reveal"><div className="cv-art"><div className="cv-sheet"><div className="cv-sheet-top"><span>PM</span><i/></div><b>Papa Mbacké<br/>Ndiaye</b><small>Développeur Web Full Stack</small><div className="cv-rule"/><i/><i/><i/><i/><i/></div><div className="cv-orbit"/></div><div className="cv-panel-copy"><span className="eyebrow">MON CV</span><h3>Un aperçu de mon parcours.</h3><p>Retrouve mes formations, mes compétences et mes réalisations dans mon CV.</p><a className="btn btn-primary" href="/CV_Papa_Mbacke_Ndiaye.pdf" download>Télécharger mon CV ↓</a></div></div>
        </div>
      </section>

      <section className="section-wrap contact-section" id="contact"><div className="contact-panel reveal"><div className="contact-copy"><span className="eyebrow">PRENONS CONTACT</span><h2>Un projet en tête ?<br/><span className="gradient-text">Construisons-le ensemble.</span></h2><p>Tu souhaites échanger au sujet d’un projet, d’une collaboration ou d’une opportunité ? Choisis le moyen de contact qui te convient.</p><div className="contact-actions"><a className="btn btn-primary" href="https://wa.me/221704753865" target="_blank" rel="noreferrer">Me contacter sur WhatsApp ↗</a><a className="btn btn-outline" href="mailto:pmbacke73@gmail.com">M’envoyer un e-mail</a></div><div className="contact-meta"><span>⌖ Dakar, Sénégal</span><a href="tel:+221704753865">+221 70 475 38 65</a><a href="mailto:pmbacke73@gmail.com">pmbacke73@gmail.com</a></div></div><div className="contact-visual"><div className="mail-orbit orbit-a"/><div className="mail-orbit orbit-b"/><div className="mail-icon">✉</div><span className="mail-spark spark-one">✦</span><span className="mail-spark spark-two">✧</span></div></div></section>
    </main>
    <footer className="site-footer"><a className="brand footer-brand" href="#accueil"><span className="brand-mark">PM</span><span><b>Papa Mbacké Ndiaye</b><small>Développeur Web Full Stack</small></span></a><p>Construire aujourd’hui, innover demain. <span>✦</span></p><span className="copyright">© {new Date().getFullYear()} Papa Mbacké Ndiaye · Dakar, Sénégal</span><a className="back-top" href="#accueil" aria-label="Retour en haut">↑</a></footer>
  </div>;
}

export default App;
