import React from 'react';
import NewsCard from '../components/NewsCard';
import pingum from '../assets/Pingum.jpg';
import gato from '../assets/gato.webp';
import nasa from '../assets/NASA.jpg';
import dog from '../assets/dog.webp';

export default function HomePage() {
  const noticias = [
    { id: 1, titulo: 'O Dia em que um Pinguim Visitou uma Cidade', resumo: 'Um pinguim escapou de um aquário na Nova Zelândia e passeou pela cidade por horas antes de ser resgatado. Fotos e vídeos viralizaram nas redes sociais.', 
      imagem: pingum }, 
    { id: 2, titulo: 'Gato Prefeito de Vila Americana', resumo: 'Um gato chamado Stubbs foi eleito “prefeito honorário” de Talkeetna, no Alasca. O bichano passou 20 anos como celebridade local, recebendo turistas e cumprimentando visitantes.', 
      imagem: gato },
    { id: 3, titulo: 'NO Dia que a NASA Perdeu uma Sonda por Um Erro de Unidade', resumo: 'Em 1999, a sonda Mars Climate Orbiter se perdeu porque engenheiros misturaram unidades métricas e imperiais. Resultado: milhões de dólares desperdiçados e muita confusão.', 
      imagem: nasa },
    { id: 4, titulo: 'Cão Surfista Salva Dono na Praia', resumo: 'Um cachorro treinado puxou seu dono que estava se afogando de volta à areia na Austrália. O vídeo viralizou e a dupla virou celebridade online', 
      imagem: dog },
  ];

  const containerStyle = {
    padding: '20px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center'
  };

  const headerStyle = {
    textAlign: 'center',
    color: '#bad4f8ff',
    marginBottom: '20px'
  };

  return (
    <div>
      <h1 style={headerStyle}>Últimas Notícias</h1>
      <div style={containerStyle}>
        {noticias.map(n => <NewsCard key={n.id} noticia={n} />)}
      </div>
    </div>
  );
}
