import React from 'react';
import profilePic from '../../public/konrad-profile.jpg';

export default function Impressum() {
  return (
    <div style={{ maxWidth: 500, margin: '40px auto', padding: 24, background: '#fff', borderRadius: 12, boxShadow: '0 2px 16px rgba(0,0,0,0.08)' }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>Information for verifying my identity</h1>
      <img src={profilePic} alt="Konrad Schreiner" style={{ width: 180, borderRadius: '50%', margin: '24px auto', display: 'block' }} />
      <div style={{ fontSize: 18, lineHeight: 1.7 }}>
        <p><strong>Name:</strong> Konrad Schreiner</p>
        <p><strong>Email:</strong> konrad.schrein@gmail.com</p>
        <p><strong>Company:</strong> Axtrelis LLC</p>
        <p><strong>Address:</strong> Johann-Meyer-Straße, Dresden, Germany</p>
      </div>
    </div>
  );
}
