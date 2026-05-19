function Dados({ clima }) {

  // mensagem inicial antes da primeira busca
  if (!clima) {
    return (
      <div className="card-clima vazio">
        <p>🔎 Busque uma cidade para ver o clima</p>
      </div>
    );
  }

  return (
    <div className="card-clima">
      <h2 className="cidade">
        {clima.nomeCidade}, {clima.pais}
      </h2>

      <div className="info-principal">
        <h1 className="temperatura">{clima.temperatura}°C</h1>
        <img 
          src={clima.icone} 
          alt={clima.descricao}
          className="icone-clima"
        />
      </div>

      <p className="descricao">{clima.descricao}</p>

      <div className="detalhes">
        <span>🌡 Sensação: {clima.sensacao}°C</span>
        <span>💧 Umidade: {clima.umidade}%</span>
        <span>💨 Vento: {clima.vento} km/h</span>
      </div>
    </div>
  );
}

export default Dados;