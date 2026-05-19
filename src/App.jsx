import { useState } from "react";
import Header from './Componentes/Header/header'
import SearchBar from './Componentes/Pesquisa/pesquisa'
import Dados from './Componentes/Dados/dados';
import Dias from './Componentes/Dias/dias';

import './App.css'
import './Componentes/Header/header.css'
import './Componentes/Pesquisa/pesquisa.css'
import './Componentes/Dias/dias.css'
import './Componentes/Dados/dados.css'

function App() {

  const API_KEY = "0302438186d5ad8d67c83a3e5a3a9891"; 

  const [clima, setClima] = useState(null);
  const [previsao, setPrevisao] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);

  async function buscarCidade(cidade) {
    try {
      setErro(null);
      setLoading(true);

      // 🌤️ CLIMA ATUAL
      const resClima = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${API_KEY}&units=metric&lang=pt_br`
      );

      if (!resClima.ok) throw new Error("Cidade não encontrada");

      const dataClima = await resClima.json();

      const dadosFormatados = {
        nomeCidade: dataClima.name,
        pais: dataClima.sys.country,
        temperatura: Math.round(dataClima.main.temp),
        descricao: dataClima.weather[0].description,
        icone: `https://openweathermap.org/img/wn/${dataClima.weather[0].icon}@2x.png`,
        sensacao: Math.round(dataClima.main.feels_like),
        umidade: dataClima.main.humidity,
        vento: Math.round(dataClima.wind.speed * 3.6),
      };

      setClima(dadosFormatados);

     
      const resForecast = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cidade}&appid=${API_KEY}&units=metric&lang=pt_br`
      );

      const dataForecast = await resForecast.json();

      
      const listaDias = dataForecast.list.filter((_, index) => index % 8 === 0);

   
const diasFormatados = dataForecast.list
  .filter(item => item.dt_txt.includes("12:00:00")) 
  .slice(0, 5) 
  .map(dia => ({
    diaSemana: new Date(dia.dt_txt).toLocaleDateString("pt-BR", {
      weekday: "short",
    }),
    icone: `https://openweathermap.org/img/wn/${dia.weather[0].icon}@2x.png`,
    descricao: dia.weather[0].description,
    min: Math.round(dia.main.temp_min),
    max: Math.round(dia.main.temp_max),
  }));

      setPrevisao(diasFormatados);

    } catch (err) {
      setErro(err.message);
      setClima(null);
      setPrevisao(null);
    } finally {
      setLoading(false);
    }
  }

 return (
  <div className="app-wrapper">
    <Header />

    <SearchBar onSearch={buscarCidade} loading={loading} />

    {loading && <p className="loading">Carregando...</p>}
    {erro && <p className="erro">{erro}</p>}

    <Dados clima={clima} />
    <Dias previsao={previsao} />
  </div>
);
}

export default App;