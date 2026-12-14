import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { CONTENT, PROFILE } from './data/portfolioData';
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './components/Icons';
import './App.css';

function formatColombiaTime() {
  try {
    return new Intl.DateTimeFormat('es-CO', {
      timeZone: 'America/Bogota',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

function App() {
  const [lang, setLang] = useState('es');
  const [selectedProjectId, setSelectedProjectId] = useState('travel-app');
  const [clock, setClock] = useState(formatColombiaTime);
  const [recentRepos, setRecentRepos] = useState([]);
  const [reposLoading, setReposLoading] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');
  const [paletteIndex, setPaletteIndex] = useState(0);
  const [toast, setToast] = useState('');
  const [formState, setFormState] = useState('idle');

  const formRef = useRef(null);
  const paletteInputRef = useRef(null);

  const t = CONTENT[lang];
  const activeCv = lang === 'es' ? PROFILE.cvEs : PROFILE.cvEn;

  const activeProject = useMemo(
    () => t.work.items.find((p) => p.id === selectedProjectId) || t.work.items[0],
    [t.work.items, selectedProjectId]
  );

  // Live Colombia clock
  useEffect(() => {
    const id = setInterval(() => setClock(formatColombiaTime()), 30000);
    return () => clearInterval(id);
  }, []);

  // Fetch live recent GitHub repositories (with silent graceful fallback)
  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/users/${PROFILE.handle}/repos?sort=updated&per_page=4`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!cancelled && Array.isArray(data)) {
          setRecentRepos(
            data
              .filter((r) => !r.fork && r.name.toLowerCase() !== PROFILE.handle.toLowerCase())
              .slice(0, 3)
          );
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setReposLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2400);
  }, []);

  const copyEmail = useCallback(() => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    showToast(CONTENT[lang].hero.copiedEmail);
  }, [lang, showToast]);

  const filteredActions = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase();
    if (!q) return t.palette.actions;
    return t.palette.actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [paletteQuery, t.palette.actions]);

  const runPaletteAction = useCallback(
    (actionId) => {
      setPaletteOpen(false);
      setPaletteQuery('');
      switch (actionId) {
        case 'projects':
          document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' });
          break;
        case 'experience':
          document.getElementById('recorrido')?.scrollIntoView({ behavior: 'smooth' });
          break;
        case 'tools':
          document.getElementById('herramientas')?.scrollIntoView({ behavior: 'smooth' });
          break;
        case 'contact':
          document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
          break;
        case 'copy-email':
          copyEmail();
          break;
        case 'cv-es':
          window.open(PROFILE.cvEs, '_blank', 'noopener,noreferrer');
          break;
        case 'cv-en':
          window.open(PROFILE.cvEn, '_blank', 'noopener,noreferrer');
          break;
        case 'toggle-lang':
          setLang((prev) => (prev === 'es' ? 'en' : 'es'));
          break;
        case 'github':
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          break;
        case 'linkedin':
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          break;
        default:
          break;
      }
    },
    [copyEmail]
  );

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
        setPaletteIndex(0);
      } else if (e.key === 'Escape' && paletteOpen) {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paletteOpen]);

  useEffect(() => {
    if (paletteOpen) {
      setTimeout(() => paletteInputRef.current?.focus(), 20);
    }
  }, [paletteOpen]);

  const handlePaletteKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setPaletteIndex((i) => Math.min(i + 1, Math.max(filteredActions.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setPaletteIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && filteredActions[paletteIndex]) {
      e.preventDefault();
      runPaletteAction(filteredActions[paletteIndex].id);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sending');
    emailjs
      .sendForm('service_iuw558p', 'template_9oquswo', formRef.current, 'WHIa0hjVLqXIXv3L1')
      .then(
        () => {
          setFormState('success');
          formRef.current?.reset();
        },
        () => {
          setFormState('error');
        }
      );
  };

  return (
    <div className="page-frame">
      <header className="topbar">
        <div className="wrap topbar-inner">
          <div className="topbar-left">
            <a href="#top" className="wordmark">
              {PROFILE.shortName}
            </a>
            {clock && (
              <span className="live-clock" aria-label="Local time in Colombia">
                {PROFILE.city} · {clock} COT
              </span>
            )}
          </div>

          <nav className="topbar-nav" aria-label="Navegación principal">
            <a href="#proyectos">{t.nav.work}</a>
            <a href="#recorrido">{t.nav.experience}</a>
            <a href="#herramientas">{t.nav.tools}</a>
            <a href="#contacto">{t.nav.contact}</a>
          </nav>

          <div className="topbar-controls">
            <button
              type="button"
              className="cmd-trigger"
              onClick={() => {
                setPaletteOpen(true);
                setPaletteIndex(0);
              }}
            >
              <span>{t.nav.cmdHint}</span>
              <span className="kbd">Ctrl K</span>
            </button>

            <div className="lang-switch" role="group" aria-label="Idioma">
              <button
                type="button"
                className={lang === 'es' ? 'active' : ''}
                onClick={() => setLang('es')}
              >
                ES
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                className={lang === 'en' ? 'active' : ''}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="wrap hero-layout">
            <div>
              <h1 className="hero-headline">
                {t.hero.headlineBefore}
                <em>{t.hero.headlineItalic}</em>
                {t.hero.headlineAfter}
              </h1>
              <p className="hero-intro">{t.hero.intro}</p>

              <div className="hero-actions">
                <a href="#proyectos" className="btn-ink">
                  <span>{t.hero.ctaWork}</span>
                  <ArrowUpRightIcon size={16} />
                </a>
                <a
                  href={activeCv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-action"
                >
                  <DownloadIcon size={15} />
                  <span>{t.hero.ctaCv}</span>
                </a>
                <button type="button" className="text-action" onClick={copyEmail}>
                  <MailIcon size={15} />
                  <span>{t.hero.copyEmail}</span>
                </button>
              </div>
            </div>

            <aside className="now-column">
              <div className="now-label">{t.hero.nowLabel}</div>
              <p className="now-text">{t.hero.nowText}</p>
              <div className="now-links">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* Live GitHub Strip */}
        <div className="github-strip">
          <div className="wrap github-strip-inner">
            <span className="github-strip-label">
              <GitHubIcon size={15} />
              <span>{t.github.label}</span>
            </span>

            <div className="github-repos-inline">
              {reposLoading ? (
                <span className="github-repo-lang">{t.github.loading}</span>
              ) : recentRepos.length > 0 ? (
                recentRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="github-repo-pill"
                  >
                    <span>{repo.name}</span>
                    {repo.language && <span className="github-repo-lang">{repo.language}</span>}
                  </a>
                ))
              ) : (
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-repo-pill"
                >
                  {t.github.fallback}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Project Workbench */}
        <section id="proyectos" className="band">
          <div className="wrap">
            <div className="band-head">
              <h2 className="band-title">{t.work.title}</h2>
              <p className="band-subtitle">{t.work.subtitle}</p>
            </div>

            <div className="workbench">
              <div className="project-index" role="tablist" aria-label={t.work.title}>
                {t.work.items.map((item) => {
                  const isActive = item.id === activeProject.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`project-row ${isActive ? 'active' : ''}`}
                      onClick={() => setSelectedProjectId(item.id)}
                      onMouseEnter={() => setSelectedProjectId(item.id)}
                    >
                      <span>
                        <span className="project-row-name">{item.name}</span>
                        <span className="project-row-meta">
                          {item.client} · {item.role}
                        </span>
                      </span>
                      <span className="project-row-year">{item.year}</span>
                    </button>
                  );
                })}
              </div>

              <article className="project-stage" role="tabpanel" aria-live="polite">
                <div className="stage-top">
                  <span className="stage-role">
                    {activeProject.client} · {activeProject.role}
                  </span>
                  <span className="project-row-year">{activeProject.year}</span>
                </div>

                <h3 className="stage-title">{activeProject.name}</h3>
                <p className="stage-summary">{activeProject.summary}</p>

                <div className="stage-block">
                  <div className="stage-block-label">{t.work.contextLabel}</div>
                  <p className="stage-context">{activeProject.context}</p>
                </div>

                <div className="stage-block">
                  <div className="stage-block-label">{t.work.decisionsLabel}</div>
                  <ul className="stage-decisions">
                    {activeProject.decisions.map((decision) => (
                      <li key={decision}>{decision}</li>
                    ))}
                  </ul>
                </div>

                <div className="stage-stack">
                  {activeProject.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="stage-footer">
                  <a
                    href={activeProject.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-action"
                  >
                    <GitHubIcon size={15} />
                    <span>{t.work.repoCta}</span>
                    <ArrowUpRightIcon size={14} />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Experience Ledger */}
        <section id="recorrido" className="band">
          <div className="wrap">
            <div className="band-head">
              <h2 className="band-title">{t.experience.title}</h2>
            </div>

            <div className="ledger">
              {t.experience.roles.map((item) => (
                <article key={item.company} className="ledger-row">
                  <div>
                    <span className="ledger-period">{item.period}</span>
                    <span className="ledger-company">{item.company}</span>
                  </div>
                  <div>
                    <h3 className="ledger-role">{item.role}</h3>
                    <p className="ledger-desc">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="education-strip">
              <h3 className="sub-heading">{t.experience.educationTitle}</h3>
              <div className="edu-grid">
                {t.experience.education.map((edu) => (
                  <div key={edu.title} className="edu-row">
                    <div>
                      <span className="edu-title">{edu.title}</span>
                      <span className="edu-place">{edu.place}</span>
                    </div>
                    <span className="edu-year">{edu.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tools */}
        <section id="herramientas" className="band">
          <div className="wrap">
            <div className="band-head">
              <h2 className="band-title">{t.tools.title}</h2>
              <p className="band-subtitle">{t.tools.note}</p>
            </div>

            <div className="tools-ledger">
              {t.tools.rows.map((row) => (
                <div key={row.area} className="tools-row">
                  <span className="tools-area">{row.area}</span>
                  <span className="tools-items">{row.items}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contacto" className="band">
          <div className="wrap contact-layout">
            <div>
              <h2 className="band-title">{t.contact.title}</h2>
              <p className="contact-lead">{t.contact.lead}</p>

              <div className="contact-direct">
                <div className="contact-direct-row">
                  <a href={`mailto:${PROFILE.email}`} className="text-action">
                    {PROFILE.email}
                  </a>
                  <button type="button" className="text-action" onClick={copyEmail}>
                    {t.hero.copyEmail}
                  </button>
                </div>
                <span className="project-row-meta">{PROFILE.city}</span>
              </div>

              <div>
                <span className="cv-block-label">{t.contact.cvLabel}</span>
                <div className="cv-links">
                  <a
                    href={PROFILE.cvEs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-action"
                  >
                    <DownloadIcon size={14} />
                    <span>{t.contact.cvEs}</span>
                  </a>
                  <a
                    href={PROFILE.cvEn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-action"
                  >
                    <DownloadIcon size={14} />
                    <span>{t.contact.cvEn}</span>
                  </a>
                </div>
              </div>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="minimal-form">
              <div className="field">
                <label htmlFor="f-name">{t.contact.form.name}</label>
                <input
                  id="f-name"
                  type="text"
                  name="name"
                  placeholder={t.contact.form.namePh}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="f-email">{t.contact.form.email}</label>
                <input
                  id="f-email"
                  type="email"
                  name="email_id"
                  placeholder={t.contact.form.emailPh}
                  required
                />
              </div>

              <div className="field full">
                <label htmlFor="f-subject">{t.contact.form.subject}</label>
                <input
                  id="f-subject"
                  type="text"
                  name="subject"
                  placeholder={t.contact.form.subjectPh}
                  required
                />
              </div>

              <div className="field full">
                <label htmlFor="f-message">{t.contact.form.message}</label>
                <textarea
                  id="f-message"
                  name="message"
                  placeholder={t.contact.form.messagePh}
                  required
                />
              </div>

              <div className="form-submit-row">
                <button type="submit" className="btn-ink" disabled={formState === 'sending'}>
                  {formState === 'sending' ? t.contact.form.sending : t.contact.form.submit}
                </button>
                {formState === 'success' && (
                  <p className="form-feedback success" role="status">
                    {t.contact.form.success}
                  </p>
                )}
                {formState === 'error' && (
                  <p className="form-feedback error" role="alert">
                    {t.contact.form.error}
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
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

      {/* Command Palette (Ctrl+K) */}
      {paletteOpen && (
        <div
          className="palette-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={() => setPaletteOpen(false)}
        >
          <div className="palette-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="palette-input-wrap">
              <input
                ref={paletteInputRef}
                type="text"
                className="palette-input"
                value={paletteQuery}
                onChange={(e) => {
                  setPaletteQuery(e.target.value);
                  setPaletteIndex(0);
                }}
                onKeyDown={handlePaletteKey}
                placeholder={t.palette.placeholder}
              />
              <span className="kbd">{t.palette.hint}</span>
            </div>

            {filteredActions.length > 0 ? (
              <ul className="palette-list">
                {filteredActions.map((action, idx) => (
                  <li key={action.id}>
                    <button
                      type="button"
                      className={`palette-item ${idx === paletteIndex ? 'selected' : ''}`}
                      onMouseEnter={() => setPaletteIndex(idx)}
                      onClick={() => runPaletteAction(action.id)}
                    >
                      <span>{action.label}</span>
                      <span className="palette-group">{action.group}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="palette-empty">{t.palette.empty}</div>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
