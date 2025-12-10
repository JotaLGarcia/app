import React from 'react';
import { useParams } from 'react-router-dom';
import pingum from '../assets/Pingum.jpg';
import gato from '../assets/gato.webp';
import nasa from '../assets/NASA.jpg';
import dog from '../assets/dog.webp';

export default function NewsDetailPage() {
  const { id } = useParams();

  // Notícias detalhadas
  const noticias = {
    1: {
      titulo: 'O Dia em que um Pinguim Visitou uma Cidade',
      conteudo: `Um pinguim escapou de um aquário na Nova Zelândia e passeou pela cidade por horas antes de ser resgatado. 
      Moradores filmaram a aventura e compartilharam nas redes sociais, tornando o animal uma celebridade instantânea. 
      As autoridades garantiram que o pinguim estava seguro e retornou ao aquário.`,
      imagem: pingum
    },
    2: {
      titulo: 'Gato Prefeito de Vila Americana',
      conteudo: `Stubbs, um gato, foi eleito “prefeito honorário” da cidade de Talkeetna, no Alasca. 
      Durante 20 anos, o felino recebeu turistas, tirou fotos e tornou-se uma atração local. 
      Embora não tivesse poderes políticos, Stubbs conquistou os corações dos moradores e visitantes.`,
      imagem: gato
    },
    3: {
      titulo: 'O Dia que a NASA Perdeu uma Sonda por Um Erro de Unidade',
      conteudo: `Em 1999, a sonda Mars Climate Orbiter da NASA se perdeu no espaço por causa de uma confusão entre unidades métricas e imperiais. 
      O erro custou milhões de dólares e é lembrado como um dos casos mais famosos de falhas de conversão de unidades na engenharia espacial.`,
      imagem: nasa
    },
    4: {
      titulo: 'Cão Surfista Salva Dono na Praia',
      conteudo: `Na Austrália, um cachorro treinado salvou seu dono que estava se afogando durante uma sessão de surf. 
      O animal puxou o surfista de volta à areia, evitando uma tragédia. 
      O vídeo viralizou e o cão se tornou uma celebridade online.`,
      imagem: dog
    }
  };

  const noticia = noticias[id] || noticias[1]; // fallback para o pinguim

  const containerStyle = {
    maxWidth: '800px',
    margin: '20px auto',
    padding: '20px',
    backgroundColor: '#3a3a3aff',
    borderRadius: '8px',
    boxShadow: '0px 3px 6px rgba(0,0,0,0.1)',
  };

  const imgStyle = {
    width: '100%',
    borderRadius: '8px',
    marginBottom: '15px'
  };

  const tituloStyle = {
    fontSize: '2rem',
    marginBottom: '15px',
    color: '#02aac4'
  };

  const conteudoStyle = {
    fontSize: '1rem',
    lineHeight: '1.6',
    color: '#fff'
  };

  return (
    <div style={containerStyle}>
      <h1 style={tituloStyle}>{noticia.titulo}</h1>
      <img src={noticia.imagem} alt={noticia.titulo} style={imgStyle} loading="lazy" />
      <p style={conteudoStyle}>{noticia.conteudo}</p>
    </div>
  );
}
