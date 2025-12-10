import React from 'react';

export default function Footer() {
  const footerStyle = {
    textAlign: 'center',
    padding: '15px 10px',
    backgroundColor: '#1d242e',
    color: '#fff',
    marginTop: '30px',
    fontSize: '0.9rem'
  };

  return (
    <footer style={footerStyle}>
      &copy; {new Date().getFullYear()} EcoNews - Todos os direitos reservados
    </footer>
  );
}
