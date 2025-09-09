// ==========================
// IMPORTA DEPENDÊNCIAS
// ==========================
 
// Express é o framework usado para criar um servidor web em Node.js
const express = require('express');
 
// CORS é um middleware que permite que front-ends hospedados em outros domínios acessem a API
const cors = require("cors");
 
// Axios é uma biblioteca para fazer requisições HTTP (GET, POST, etc.) para outras APIs
const axios = require('axios');
 
// ==========================
// CONFIGURAÇÃO DO SERVIDOR
// ==========================
 
// Cria uma instância do Express, que representa nosso servidor
const app = express();
 
// Define a porta onde o servidor vai escutar.
// A URL será http://localhost:3000
const PORT = 3000;
// Aplica o middleware CORS para permitir requisições de outros domínios
app.use(cors());
 
// ==========================
// FUNÇÃO AUXILIAR: CONSULTA CEP
// ==========================
 
// Função assíncrona que consulta a API pública ViaCEP
// Recebe o CEP como parâmetro
async function getCep(cep) {
  // Monta a URL da API ViaCEP usando o CEP informado
  const url = `https://viacep.com.br/ws/${cep}/json/`;
 
  // Faz a requisição HTTP GET para a API ViaCEP
  const response = await axios.get(url);
 
  // Retorna apenas o corpo da resposta (os dados do CEP)
  return response.data;
}
 
// ==========================
// FUNÇÃO AUXILIAR: CONSULTA POKÉMON
// ==========================
 
// Função assíncrona que consulta a API pública Pokémon
// Recebe o nome do Pokémon como parâmetro
async function getPokemon(name) {
  // Monta a URL da API Pokémon usando o nome informado
  const url = `https://pokeapi.co/api/v2/pokemon/${name}`;
 
  // Faz a requisição HTTP GET para a API Pokémon
  const response = await axios.get(url);
 
  // Retorna apenas o corpo da resposta (os dados do Pokémon)
  return response.data;
}
 
// ==========================
// ROTA GET /cep
// ==========================
 
// Rota para consultar CEP
// Exemplo de uso no navegador ou Postman: http://localhost:3000/cep?cep=01001000
app.get('/cep', async (req, res) => {
  // Extrai o parâmetro 'cep' da query string (?cep=01001000)
  const { cep } = req.query;
 
  // Validação: se não passar o CEP, retorna erro 400 (Bad Request)
  if (!cep) return res.status(400).json({ error: 'Informe um CEP' });
 
  try {
    // Chama a função auxiliar getCep para obter os dados do CEP
    const data = await getCep(cep);
 
    // Retorna os dados em JSON para o cliente
    res.json(data);
  } catch (err) {
    // Caso haja erro (API fora do ar, CEP inválido, etc.), retorna erro 500
    res.status(500).json({ error: 'Erro ao consultar CEP' });
  }
});
// ==========================
// ROTA GET /pokemon
// ==========================
 
// Rota para consultar Pokémon
// Exemplo de uso: http://localhost:3000/pokemon?name=pikachu
app.get('/pokemon', async (req, res) => {
  // Extrai o parâmetro 'name' da query string (?name=pikachu)
  const { name } = req.query;
 
  // Validação: se não passar o nome do Pokémon, retorna erro 400
  if (!name) return res.status(400).json({ error: 'Informe o nome do Pokémon' });
 
  try {
    // Chama a função auxiliar getPokemon para obter os dados
    // Converte o nome para minúsculo para evitar erros
    const data = await getPokemon(name.toLowerCase());
 
    // Retorna um JSON simplificado com os dados principais
    res.json({
      name: data.name,                           // Nome do Pokémon
      id: data.id,                               // ID do Pokémon
      height: data.height,                       // Altura
      weight: data.weight,                       // Peso
      types: data.types.map(t => t.type.name)    // Tipos do Pokémon (array de strings)
    });
  } catch (err) {
    // Caso haja erro (nome inválido ou API fora do ar), retorna erro 500
    res.status(500).json({ error: 'Erro ao consultar Pokémon' });
  }
});
 
// ==========================
// INICIA O SERVIDOR
// ==========================
 
// Inicia o servidor na porta definida
// Quando iniciar, exibe a URL no console