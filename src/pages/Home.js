import React from 'react';

export default function Home() {
  return (
    <>
      {/* HERO with your video */}
      <header id="home" className="hero">
        <video
          className="hero-bg"
          autoPlay
          muted
          loop
          playsInline
          src="/hero.mp4"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Privacy in a Tap</h1>
          <p>Switchable smart glass & film for homes, offices, clinics, and hotels.</p>
          <a href="/contact" className="btn-hero">Get a Free Quote</a>
        </div>
      </header>

      {/* Sector cards (Commercial / Residential / Medical / Hotel) */}
      <section className="section">
        <div className="container">
          <h2 style={{textAlign:'center', marginBottom:'1rem'}}>Where It Fits Best</h2>
          <p style={{textAlign:'center', color:'#64748b', marginBottom:'1.5rem'}}>
            The same technology adapts to different spaces — from boardrooms to bathrooms.
          </p>

          <div className="sectors">
            <a className="sector-card" href="/products">
              <h3>Commercial / Office</h3>
              <p>Meeting rooms, partitions, and façades — collaboration by day, privacy on demand.</p>
              <span className="sector-cta">View projects →</span>
            </a>
            <a className="sector-card" href="/products">
              <h3>Residential</h3>
              <p>Bedrooms, bathrooms, and living spaces — clear views when you want, privacy when you need.</p>
              <span className="sector-cta">View projects →</span>
            </a>
            <a className="sector-card" href="/products">
              <h3>Medical</h3>
              <p>Clinics, ICUs, and ORs — hygienic surfaces with instant privacy.</p>
              <span className="sector-cta">View projects →</span>
            </a>
            <a className="sector-card" href="/products">
              <h3>Hotel</h3>
              <p>Suites and spa zones — luxury feel without curtains or blinds.</p>
              <span className="sector-cta">View projects →</span>
            </a>
          </div>
        </div>
      </section>

      {/* ON/OFF demo (simple simulated split) */}
      <section className="section">
        <div className="container">
          <h2 style={{textAlign:'center', marginBottom:'1rem'}}>Instant, Switchable Privacy</h2>
          <p style={{textAlign:'center', color:'#64748b', marginBottom:'1.5rem'}}>
            Power on = transparent. Power off = frosted. It’s that simple.
          </p>

          <div className="onoff">
            <div className="onoff-half on">
              <span className="onoff-chip">ON — Clear</span>
            </div>
            <div className="onoff-half off">
              <span className="onoff-chip">OFF — Frosted</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section">
        <div className="container">
          <h2 style={{textAlign:'center', marginBottom:'1rem'}}>Why Choose HD Smart Glass Egypt</h2>
          <div className="benefits">
            <div className="benefit">
              <h3>Fast Switching</h3>
              <p>From clear to frosted in under a second.</p>
            </div>
            <div className="benefit">
              <h3>Energy Smart</h3>
              <p>Cuts heat and glare to support comfortable interiors.</p>
            </div>
            <div className="benefit">
              <h3>Clean & Hygienic</h3>
              <p>Smooth glass beats fabric curtains for clinics and hotels.</p>
            </div>
            <div className="benefit">
              <h3>Retrofit or New Build</h3>
              <p>Self-adhesive film for existing glass, or laminated smart glass from factory.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery / Selected Projects */}
      <section className="section">
        <div className="container">
          <h2 style={{textAlign:'center', marginBottom:'1rem'}}>Selected Projects</h2>
          <p style={{textAlign:'center', color:'#64748b', marginBottom:'1.5rem'}}>
            A few examples of how we’ve transformed spaces with smart glass.
          </p>

          <div className="gallery">
            <div className="gallery-item"><img src="https://images.unsplash.com/photo-1507209696998-3c532be9b2b1?q=80&w=800&auto=format&fit=crop" alt="Project 1" /></div>
            <div className="gallery-item"><img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop" alt="Project 2" /></div>
            <div className="gallery-item"><img src="https://images.unsplash.com/photo-1529429612777-94caaa834d0d?q=80&w=800&auto=format&fit=crop" alt="Project 3" /></div>
            <div className="gallery-item"><img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800&auto=format&fit=crop" alt="Project 4" /></div>
            <div className="gallery-item"><img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop" alt="Project 5" /></div>
            <div className="gallery-item"><img src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop" alt="Project 6" /></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{textAlign:'center'}}>
        <div className="container">
          <h2>Ready to plan your project?</h2>
          <p style={{color:'#64748b'}}>Tell us sizes, location, and timeline — we’ll advise and quote quickly.</p>
          <a href="/contact" className="btn-hero" style={{marginTop:12}}>Talk to Sales</a>
        </div>
      </section>
    </>
  );
}
