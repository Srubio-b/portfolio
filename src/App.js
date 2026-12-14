import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { CONTENT, PROFILE } from './data/portfolioData';
import {
  ArrowUpRightIcon,
  CloseIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
} from './components/Icons';
import './App.css';

function App() {
  const [lang, setLang] = useState('es');
  const [activeFilter, setActiveFilter] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formState, setFormState] = useState('idle'); // idle | sending | success | error
  const formRef = useRef(null);

  const t = CONTENT[lang];
  const activeCv = lang === 'es' ? PROFILE.cvEs : PROFILE.cvEn;

  const featuredProject = t.projects.items.find((p) => p.featured);
  const otherProjects = t.projects.items.filter((p) => {
    if (p.featured) return false;
    if (activeFilter === 'all') return true;
    return p.category === activeFilter;
  });

  const showFeatured =
    featuredProject && (activeFilter === 'all' || activeFilter === featuredProject.category);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sending');

    emailjs
      .sendForm('service_iuw558p', 'template_9oquswo', formRef.current, 'WHIa0hjVLqXIXv3L1')
      .then(
        () => {
          setFormState('success');
          if (formRef.current) formRef.current.reset();
        },
        () => {
          setFormState('error');
        }
      );
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">SR</span>
            <span>{PROFILE.shortName}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#proyectos">{t.nav.projects}</a>
            <a href="#experiencia">{t.nav.experience}</a>
            <a href="#habilidades">{t.nav.skills}</a>
            <a href="#contacto">{t.nav.contact}</a>
          </nav>

          <div className="header-actions">
            <div className="lang-toggle" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={`lang-btn ${lang === 'es' ? 'active' : ''}`}
                onClick={() => setLang('es')}
              >
                ES
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>

            <a
              href={activeCv}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm header-cv-btn"
            >
              <DownloadIcon size={15} />
              <span>{t.nav.downloadCv}</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <nav className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`} aria-label="Mobile navigation">
          <a href="#proyectos" onClick={() => setMobileMenuOpen(false)}>
            {t.nav.projects}
          </a>
          <a href="#experiencia" onClick={() => setMobileMenuOpen(false)}>
            {t.nav.experience}
          </a>
          <a href="#habilidades" onClick={() => setMobileMenuOpen(false)}>
            {t.nav.skills}
          </a>
          <a href="#contacto" onClick={() => setMobileMenuOpen(false)}>
            {t.nav.contact}
          </a>
          <a
            href={activeCv}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            <DownloadIcon size={15} />
            <span>{t.nav.downloadCv}</span>
          </a>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div>
              <div className="status-pill">
                <span className="status-dot" />
                <span>{t.hero.badge}</span>
              </div>
              <h1 className="hero-title">{t.hero.title}</h1>
              <p className="hero-subtitle">{t.hero.subtitle}</p>

              <div className="hero-actions">
                <a href="#proyectos" className="btn btn-primary">
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowUpRightIcon size={16} />
                </a>
                <a
                  href={activeCv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <DownloadIcon size={16} />
                  <span>{t.hero.ctaSecondary}</span>
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-link"
                >
                  <GitHubIcon size={18} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-link"
                >
                  <LinkedInIcon size={18} />
                  <span>LinkedIn</span>
                </a>
                <a href={`mailto:${PROFILE.email}`} className="icon-link">
                  <MailIcon size={18} />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </div>

            <aside className="hero-panel" aria-label={t.hero.panelTitle}>
              <div className="hero-panel-header">
                <span className="hero-panel-title">{t.hero.panelTitle}</span>
                <span className="project-year">2026</span>
              </div>
              <ul className="hero-panel-list">
                {t.hero.panelItems.map((item) => (
                  <li key={item.label}>
                    <span className="panel-label">{item.label}</span>
                    <span className="panel-value">{item.value}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* Projects */}
        <section id="proyectos" className="section-block">
          <div className="container">
            <div className="projects-top-bar">
              <div className="section-header">
                <span className="section-eyebrow">{t.projects.eyebrow}</span>
                <h2 className="section-title">{t.projects.title}</h2>
                <p className="section-subtitle">{t.projects.subtitle}</p>
              </div>

              <div className="filter-group" role="tablist" aria-label="Project filters">
                {t.projects.filters.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === filter.id}
                    className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                    onClick={() => setActiveFilter(filter.id)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {showFeatured && (
              <article className="featured-card">
                <div>
                  <div className="featured-meta">
                    <span className="featured-badge">{t.projects.featuredBadge}</span>
                    <span className="project-year">{featuredProject.year}</span>
                  </div>
                  <h3 className="featured-title">{featuredProject.title}</h3>
                  <p className="project-summary">{featuredProject.summary}</p>
                  <div className="tag-row">
                    {featuredProject.stack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={featuredProject.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <GitHubIcon size={16} />
                    <span>{t.projects.codeLabel}</span>
                    <ArrowUpRightIcon size={15} />
                  </a>
                </div>

                <div className="architecture-box">
                  <div className="architecture-label">{t.projects.architectureLabel}</div>
                  <ul className="architecture-list">
                    {featuredProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            )}

            {otherProjects.length > 0 && (
              <div className="projects-grid">
                {otherProjects.map((project) => (
                  <article key={project.id} className="project-card">
                    <div>
                      <div className="project-card-top">
                        <h3 className="project-card-title">{project.title}</h3>
                        <span className="project-year">{project.year}</span>
                      </div>
                      <p className="project-summary">{project.summary}</p>
                    </div>
                    <div>
                      <div className="tag-row">
                        {project.stack.map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <GitHubIcon size={15} />
                        <span>{t.projects.codeLabel}</span>
                        <ArrowUpRightIcon size={14} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experiencia" className="section-block">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.experience.eyebrow}</span>
              <h2 className="section-title">{t.experience.title}</h2>
              <p className="section-subtitle">{t.experience.subtitle}</p>
            </div>

            <div className="experience-layout">
              <div className="timeline">
                {t.experience.roles.map((item) => (
                  <article key={item.company} className="role-card">
                    <div className="role-header">
                      <h3 className="role-title">{item.role}</h3>
                      <span className="role-period">{item.period}</span>
                    </div>
                    <div className="role-company">{item.company}</div>
                    <ul className="role-bullets">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <aside className="education-panel">
                <h3 className="education-panel-title">{t.experience.educationTitle}</h3>
                <ul className="education-list">
                  {t.experience.education.map((edu) => (
                    <li key={edu.title} className="education-item">
                      <div>
                        <span className="edu-name">{edu.title}</span>
                        <span className="edu-org">{edu.org}</span>
                      </div>
                      <span className="edu-year">{edu.year}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="habilidades" className="section-block">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">{t.skills.eyebrow}</span>
              <h2 className="section-title">{t.skills.title}</h2>
              <p className="section-subtitle">{t.skills.subtitle}</p>
            </div>

            <div className="skills-grid">
              {t.skills.groups.map((group) => (
                <div key={group.name} className="skill-card">
                  <h3 className="skill-card-title">{group.name}</h3>
                  <div className="skill-pills">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contacto" className="section-block">
          <div className="container contact-grid">
            <div>
              <span className="section-eyebrow">{t.contact.eyebrow}</span>
              <h2 className="section-title">{t.contact.title}</h2>
              <p className="section-subtitle">{t.contact.subtitle}</p>

              <div className="contact-info-list">
                <div className="contact-info-item">
                  <span className="contact-info-icon">
                    <MailIcon size={18} />
                  </span>
                  <div>
                    <span className="contact-info-label">Email</span>
                    <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                  </div>
                </div>
                <div className="contact-info-item">
                  <span className="contact-info-icon">
                    <MapPinIcon size={18} />
                  </span>
                  <div>
                    <span className="contact-info-label">{t.contact.locationLabel}</span>
                    <span>{t.contact.locationValue}</span>
                  </div>
                </div>
              </div>

              <div className="cv-downloads">
                <span className="contact-info-label">{t.contact.cvSectionLabel}</span>
                <div className="cv-buttons">
                  <a
                    href={PROFILE.cvEs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <DownloadIcon size={15} />
                    <span>{t.contact.cvEsLabel}</span>
                  </a>
                  <a
                    href={PROFILE.cvEn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <DownloadIcon size={15} />
                    <span>{t.contact.cvEnLabel}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <form ref={formRef} onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact-name">{t.contact.form.name}</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder={t.contact.form.namePlaceholder}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-email">{t.contact.form.email}</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email_id"
                      placeholder={t.contact.form.emailPlaceholder}
                      required
                    />
                  </div>
                  <div className="form-field full">
                    <label htmlFor="contact-subject">{t.contact.form.subject}</label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      placeholder={t.contact.form.subjectPlaceholder}
                      required
                    />
                  </div>
                  <div className="form-field full">
                    <label htmlFor="contact-message">{t.contact.form.message}</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder={t.contact.form.messagePlaceholder}
                      required
                    />
                  </div>
                </div>

                <div className="form-footer">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={formState === 'sending'}
                  >
                    {formState === 'sending' ? t.contact.form.sending : t.contact.form.submit}
                  </button>

                  {formState === 'success' && (
                    <div className="form-status success" role="status">
                      {t.contact.form.success}
                    </div>
                  )}
                  {formState === 'error' && (
                    <div className="form-status error" role="alert">
                      {t.contact.form.error}
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
          <div className="footer-links">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
