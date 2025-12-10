import React from 'react';
import { Link } from 'react-router-dom';

export default function NewsCard({ noticia }) {
  const cardStyle = {
    border: '1px solid #330101ff',
    borderRadius: '8px',
    width: '300px',
    maxWidth: '90vw',
    overflow: 'hidden',
    backgroundColor: '#100229ff',
    boxShadow: '0px 3px 6px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s',
    marginBottom: '20px',
    flex: '1 1 300px',
    color: '#fff'
  };

  const imgStyle = {
    width: '100%',
    height: '180px',
    objectFit: 'cover'
  };

  const linkStyle = {
    display: 'block',
    padding: '10px',
    backgroundColor: '#02aac4',
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    borderBottomLeftRadius: '8px',
    borderBottomRightRadius: '8px',
    textDecoration: 'none'
  };

  return (
    <div style={cardStyle}>
      <img src={noticia.imagem} alt={noticia.titulo} style={imgStyle} loading="lazy" />
      <h3 style={{ padding: '10px' }}>{noticia.titulo}</h3>
      <p style={{ padding: '0 10px 10px 10px' }}>{noticia.resumo}</p>
      <Link style={linkStyle} to={`/detalhe/${noticia.id}`}>Ver detalhes</Link>
    </div>
  );
}
