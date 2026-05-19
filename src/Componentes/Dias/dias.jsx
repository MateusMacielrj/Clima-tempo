function Dias({ previsao }) {

  if (!previsao || previsao.length === 0) {
    return (
      <div className="container-previsao vazio">
        <p>📅 A previsão aparecerá aqui após a busca</p>
      </div>
    );
  }

  return (
    <section className="container-previsao">
      <h3>📅 Próximos dias</h3>

      <div className="lista-previsao">
        {previsao.map((dia, index) => (
          <div key={index} className="card-dia">
            <h4>{dia.diaSemana}</h4>

            <img 
              src={dia.icone} 
              alt={dia.descricao}
              className="icone-dia"
            />

            <p className="descricao-dia">{dia.descricao}</p>

            <span className="temp-dia">
              {dia.min}° / {dia.max}°
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Dias;