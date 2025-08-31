import React from 'react';

export default function About() {
  return (
    <main className="section">
      <div className="container">
        <h2>Our Journey</h2>
        <p>
          HD Smart Glass began with Lebanese entrepreneur and partner <strong>Jad Hamadeh</strong>,
          who established the headquarters in the UAE. Today, the company operates across
          <strong> 9 active branches globally</strong>.
        </p>
        <p>
          In Egypt, the journey started in 2022 when four partners launched the branch:
          <strong> Eng. Omar Sharafeldin</strong> (acting CEO & Partner),
          <strong> Eng. Seif El-Attal</strong> (Co-Founder & Partner),
          <strong> Mr. Mohamed El-Attal</strong> (Co-Founder & Partner), and
          <strong> Mr. Adham El-Bedewy</strong> (Co-Founder & Partner).
        </p>
        <p>
          Under the leadership of <strong>Eng. Omar Sharafeldin</strong>, the Egypt branch
          grew from a startup into a <strong>fully operational system</strong> with its own
          factory, dedicated offices, and a team of 26+ employees. Special credit also goes
          to <strong>Jad Hamadeh</strong> for the founding vision.
        </p>

        <div className="about-cards" style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(240px,1fr))', gap:'14px', marginTop:'16px'}}>
          <div className="product-card">
            <h3>Leadership</h3>
            <p>CEO: Eng. Omar Sharafeldin — scaling operations and delivering quality nationwide.</p>
          </div>
          <div className="product-card">
            <h3>Partners</h3>
            <p>Eng. Seif El-Attal, Mr. Mohamed El-Attal, Mr. Adham El-Bedewy — co-founders and strategic partners.</p>
          </div>
          <div className="product-card">
            <h3>Global Roots</h3>
            <p>Founded by Jad Hamadeh in the UAE. Now 9 branches worldwide — bringing expertise to Egypt.</p>
          </div>
        </div>

        <div style={{marginTop: 36}}>
          <h3>Key Milestones</h3>
          <ul>
            <li>2022 — Egypt franchise launched</li>
            <li>2023 — Factory setup completed</li>
            <li>2024 — Team grew beyond 26 employees</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
