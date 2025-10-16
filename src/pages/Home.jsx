import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home" role="main">
      {/* Hero */}
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="home-hero__content">
          <h1 id="hero-title">
            Bienvenido a <span className="highlight">AgroSense</span>
          </h1>
          <p className="home-hero__subtitle">
            Conecta tecnología y agricultura para optimizar recursos, monitorear cultivos y
            mejorar la producción de manera sostenible.
          </p>
          <div className="home-cta">
            <Link to="/register" className="btn btn--primary" aria-label="Crear cuenta gratis">
              Comenzar gratis
            </Link>
            <Link to="/login" className="btn btn--secondary" aria-label="Ver demo">
              Ver demo
            </Link>
          </div>
          <p className="home-proof" aria-live="polite">
            +200 productores ya confían en AgroSense
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="home-features" aria-label="Características principales">
        <article className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            {/* Leaf icon */}
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
              <path d="M5 12C12 12 12 5 19 5C19 12 12 19 5 19C5 19 5 12 5 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h3>Monitoreo en tiempo real</h3>
          <p>Visualiza humedad, temperatura y alertas desde cualquier dispositivo.</p>
        </article>
        <article className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            {/* Chart icon */}
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
              <path d="M4 19V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M9 19V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M14 19V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M19 19V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <h3>Decisiones basadas en datos</h3>
          <p>Paneles intuitivos para planificar riego, siembra y cosecha.</p>
        </article>
        <article className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            {/* Cloud icon */}
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
              <path d="M7 18H17C19.7614 18 22 15.7614 22 13C22 10.2386 19.7614 8 17 8C16.6903 8 16.3895 8.03041 16.1 8.08889C15.2697 5.71858 12.9485 4 10.25 4C7.011 4 4.399 6.612 4.399 9.851C2.458 10.47 1 12.28 1 14.4C1 16.985 3.015 19 5.6 19H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h3>Acceso desde cualquier lugar</h3>
          <p>Tu información segura en la nube, disponible 24/7.</p>
        </article>
        <article className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            {/* Shield icon */}
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
              <path d="M12 3L4 6V11C4 16.523 7.582 20.74 12 22C16.418 20.74 20 16.523 20 11V6L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h3>Seguridad de nivel empresarial</h3>
          <p>Buenas prácticas de seguridad y privacidad para tus datos.</p>
        </article>
      </section>

      {/* CTA final */}
      <section className="home-ctaBanner" aria-label="Call to action final">
        <h2>Optimiza tu campo con datos inteligentes</h2>
        <Link to="/register" className="btn btn--primary" aria-label="Crear mi cuenta">
          Crear mi cuenta
        </Link>
      </section>
    </div>
  );
}

export default Home;