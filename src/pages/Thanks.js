import React from 'react';

export default function Thanks() {
  return (
    <main className="section" style={{textAlign:'center', padding:'4rem 1rem'}}>
      <h2>Thank You!</h2>
      <p>Your message has been sent. Our sales team will get back to you shortly.</p>
      <p style={{marginTop:20}}>
        <a href="/" className="btn-hero">Back to Home</a>
      </p>
    </main>
  );
}
