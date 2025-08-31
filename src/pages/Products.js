import React from 'react';

export default function Products() {
  return (
    <main className="products">
      <div className="container">
        <h2>Our Products & Services</h2>

        <div className="product-list" style={{marginTop: 24}}>
          <div className="product-card">
            <h3>Smart Film</h3>
            <ul>
              <li>Self-adhesive retrofit for existing glass</li>
              <li>Fast installation, minimal downtime</li>
              <li>Ideal for clinics, offices, meeting rooms</li>
            </ul>
          </div>

          <div className="product-card">
            <h3>Smart Glass</h3>
            <ul>
              <li>PDLC laminated between glass layers</li>
              <li>Highest clarity & durability</li>
              <li>Custom sizes, shapes, and specs</li>
            </ul>
          </div>

          <div className="product-card">
            <h3>Glass & Aluminum Works</h3>
            <ul>
              <li>Framings, partitions, façades</li>
              <li>Premium finishes and hardware</li>
              <li>End-to-end engineering & installation</li>
            </ul>
          </div>

          <div className="product-card">
            <h3>Heat Insulation</h3>
            <ul>
              <li>Solar control films</li>
              <li>UV blocking for comfort</li>
              <li>Energy savings year-round</li>
            </ul>
          </div>

          <div className="product-card">
            <h3>Vinyl & Colored Films</h3>
            <ul>
              <li>Branding & privacy graphics</li>
              <li>Decorative options for homes & offices</li>
              <li>Removable and clean</li>
            </ul>
          </div>

          <div className="product-card">
            <h3>Mirrors (Bathrooms & More)</h3>
            <ul>
              <li>Custom sizes and lighting</li>
              <li>Fog-resistant options</li>
              <li>Elegant finishes</li>
            </ul>
          </div>
        </div>

        <div style={{marginTop: 40}}>
          <h3>Reference Projects</h3>
          <p>We’ll add your client list here (Client / Location / Year) once you share your file.</p>
        </div>
      </div>
    </main>
  );
}
