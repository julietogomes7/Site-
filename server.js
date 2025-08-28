// Importando o express
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Dados fixos (pra testar)
const cidades = {
  "sao-paulo": { nome: "São Paulo", temperatura: "28°C", vento: "10 km/h", tempo: "Ensolarado" },
  "rio-de-janeiro": { nome: "Rio de Janeiro", temperatura: "30°C", vento: "12 km/h", tempo: "Nublado" },
  "belo-horizonte": { nome: "Belo Horizonte", temperatura: "25°C", vento: "8 km/h", tempo: "Chuva" },
};

// Função pra pegar data/hora
function getDataHora() {
  return new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
}

// Página inicial
app.get("/", (req, res) => {
  let html = `
    <h1>🌤️ Servidor de Clima</h1>
    <p>Escolha a cidade:</p>
    <ul>
      ${Object.keys(cidades).map(c => `<li><a href="/${c}">${cidades[c].nome}</a></li>`).join("")}
    </ul>
  `;
  res.send(html);
});

// Rotas de cada cidade
Object.keys(cidades).forEach(key => {
  app.get(`/${key}`, (req, res) => {
    const cidade = cidades[key];
    let html = `
      <h1>Clima em ${cidade.nome}</h1>
      <p>🌡️ Temperatura: ${cidade.temperatura}</p>
      <p>💨 Vento: ${cidade.vento}</p>
      <p>⛅ Tempo: ${cidade.tempo}</p>
      <p>📅 Data/Hora: ${getDataHora()}</p>
      <a href="/">Voltar</a>
    `;
    res.send(html);
  });
});

// Rodar servidor
app.listen(PORT, () => console.log(`🔥 Servidor rodando em http://localhost:${PORT}`));
