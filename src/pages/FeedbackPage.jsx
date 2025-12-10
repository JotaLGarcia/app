import React, { useState } from 'react';
import { salvarFeedbackOffline } from '../services/backgroundSync';

export default function FeedbackPage() {
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');

  const containerStyle = {
    maxWidth: '500px',
    margin: '20px auto',
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0px 3px 6px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  };

  const inputStyle = {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    fontSize: '1rem'
  };

  const buttonStyle = {
    backgroundColor: '#02aac4',
    color: '#fff',
    fontWeight: 'bold',
    padding: '12px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer'
  };

  const enviarFeedback = async (e) => {
    e.preventDefault();
    if (!nome || !mensagem) return alert('Preencha todos os campos!');

    const feedback = { nome, mensagem, data: new Date().toISOString() };
    await salvarFeedbackOffline(feedback);
    alert('Feedback enviado ou salvo para envio offline!');
    setNome(''); setMensagem('');
  };

  return (
    <div style={containerStyle}>
      <h1>Envie seu Feedback</h1>
      <form onSubmit={enviarFeedback} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input style={inputStyle} placeholder="Seu nome" value={nome} onChange={e => setNome(e.target.value)} required />
        <textarea style={inputStyle} placeholder="Sua sugestão ou feedback" value={mensagem} onChange={e => setMensagem(e.target.value)} required />
        <button style={buttonStyle} type="submit">Enviar</button>
      </form>
    </div>
  );
}
