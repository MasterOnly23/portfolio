import Image from "next/image";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { stackGroups } from "@/data/stack";

const navItems = ["About", "Experience", "Projects", "Stack", "Now", "Contact"];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Inicio">
          JFD
        </a>
        <nav aria-label="Secciones principales">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
      </header>

      <section className="hero" id="top">
        <Image
          className="hero-image"
          src="/images/hero-systems.png"
          alt="Workspace tecnico con API, OCR, datos y logs de despliegue"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">{profile.location}</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-copy">{profile.summary}</p>
          <div className="hero-proof" aria-label="Resumen tecnico">
            <div>
              <strong>Backend</strong>
              <span>Django, DRF, FastAPI</span>
            </div>
            <div>
              <strong>Dominio</strong>
              <span>Finanzas, OCR, automatizacion</span>
            </div>
            <div>
              <strong>Entrega</strong>
              <span>APIs, integraciones, despliegue</span>
            </div>
          </div>
          <div className="hero-actions" aria-label="Acciones principales">
            <a className="primary-link" href="#projects">
              Ver proyectos
            </a>
            <a className="secondary-link" href="#contact">
              Contacto
            </a>
          </div>
          <ul className="focus-list" aria-label="Areas de foco">
            {profile.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section intro-grid" id="about">
        <div>
          <p className="section-kicker">About</p>
          <h2>Construyo soluciones completas, con foco fuerte en backend.</h2>
        </div>
        <div className="text-stack">
          <p>{profile.positioning}</p>
          <p>
            Me interesa entender el problema antes de escribir codigo: que datos
            existen, que reglas importan, que integraciones condicionan la solucion y
            como se va a operar despues del despliegue.
          </p>
        </div>
      </section>

      <section className="section experience-band" id="experience">
        <p className="section-kicker">Experience</p>
        <div className="experience-layout">
          <h2>Software para operacion financiera, validaciones e integraciones.</h2>
          <div className="text-stack">
            <p>
              Actualmente trabajo desarrollando software para el sector financiero,
              participando en proyectos de banca digital, onboarding, gestion documental,
              seguridad, APIs, integraciones y flujos financieros.
            </p>
            <p>
              Tambien he construido aplicaciones internas para empresas, con foco en
              procesos administrativos, reportes, automatizacion y trazabilidad.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <p className="section-kicker">Projects</p>
          <h2>Proyectos como evidencia tecnica.</h2>
          <p>Vista corta por ahora. Las capturas reales van a reemplazar los placeholders.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.slug}>
              <div className="project-visual" aria-hidden="true">
                <div className="visual-topbar">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="visual-body">
                  {project.proofPoints.map((point) => (
                    <span key={point}>{point}</span>
                  ))}
                </div>
              </div>
              <div className="project-content">
                <div className="project-head">
                  <p>{project.status}</p>
                  <h3>{project.name}</h3>
                </div>
                <p className="project-summary">{project.summary}</p>
                <div className="project-split">
                  <div>
                    <h4>Problema</h4>
                    <p>{project.problem}</p>
                  </div>
                  <div>
                    <h4>Arquitectura</h4>
                    <p>{project.architecture.slice(0, 2).join(" ")}</p>
                  </div>
                </div>
                <div className="tag-row">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section stack-section" id="stack">
        <div className="section-heading">
          <p className="section-kicker">Tech Stack</p>
          <h2>Herramientas que uso para construir y operar software.</h2>
        </div>
        <div className="stack-grid">
          {stackGroups.map((group) => (
            <div className="stack-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section now-contact" id="now">
        <div>
          <p className="section-kicker">Now</p>
          <h2>Actualmente explorando</h2>
          <div className="tag-row now-tags">
            {profile.currentExploration.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <div className="contact-panel" id="contact">
          <p className="section-kicker">Contact</p>
          <h2>Hablemos de software serio.</h2>
          <p>
            Me interesan productos con APIs, backend, automatizacion, IA aplicada,
            OCR, fintech o herramientas internas que resuelvan problemas concretos.
          </p>
          <a className="primary-link" href="mailto:pipedaza.dev@gmail.com">
            pipedaza.dev@gmail.com
          </a>
        </div>
      </section>
    </main>
  );
}
