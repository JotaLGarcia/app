import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    backgroundColor: '#02aac411',
    color: '#fff',
    flexWrap: 'wrap'
  };

  const logoStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold'
  };

  const navStyle = {
    display: 'flex',
    gap: '15px'
  };

  const linkStyle = {
    color: '#00ccffff',
    textDecoration: 'none',
    fontWeight: 'bold'
  };

  return (
    <header style={headerStyle}>
      <div style={logoStyle}>EcoNews</div>
      <nav style={navStyle}>
        <Link style={linkStyle} to="/">Home</Link>
        <Link style={linkStyle} to="/feedback">Feedback</Link>
      </nav>
    </header>
  );
}
