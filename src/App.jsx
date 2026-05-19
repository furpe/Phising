import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [contador, setContador] = useState(null);
  const [loading, setLoading] = useState(true);

  // CONFIGURAÇÕES DA API FORNECIDAS
  const API_BASE = "https://api.counterapi.dev/v2/davi-furlan-pereira-colegio-raphael-di-santos-team-4165/first-counter-4165";
  const API_KEY = "ut_7VvlqlBV4AZvrSAfaXe75xGvJwYIUYeko3L00mwQ";

  useEffect(() => {
    let controle = false;

    const contarAcesso = async () => {
      if (controle) return;

      try {
        // O endpoint "/up" incrementa +1 e retorna o novo valor
        const resposta = await fetch(`${API_BASE}/up`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${API_KEY}`
          }
        });

        if (!resposta.ok) throw new Error("Erro ao conectar com a CounterAPI");
        
        const dados = await resposta.json();
        
        if (!controle) {
          // A API retorna o objeto { count: X, ... }
          setContador(dados.count);
          setLoading(false);
        }
      } catch (error) {
        console.error("Erro na API, usando backup local:", error);
        
        if (!controle) {
          let localHits = parseInt(localStorage.getItem('backup_hits')) || 0;
          localHits++;
          localStorage.setItem('backup_hits', localHits);
          setContador(localHits);
          setLoading(false);
        }
      }
    };

    contarAcesso();

    return () => {
      controle = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="container">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div className="emoji">⚠️</div>
        <h1 className="titulo">ALERTA DE SEGURANÇA</h1>
        
        <p className="texto-principal">
          Você e mais <span className="destaque">{contador}</span> pessoas caíram nesse phishing!
        </p>

        <hr className="divisor" />

        <p className="subtexto">
          Esta é uma campanha educacional da <strong>Operação Escudo Humano</strong>. 
          Nenhum dado real foi capturado ou armazenado, cumprindo as normas éticas da atividade. 
          Fique atento aos sinais de engenharia social!
        </p>
      </div>
    </div>
  );
}

export default App;