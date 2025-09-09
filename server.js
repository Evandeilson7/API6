const express = require('express');
const axios = require('axios');
const app = express();

// Rota principal - só para ver se funciona
app.get('/', (req, res) => {
  res.json({ 
    message: '🎉 Minha API está funcionando!',
    como_usar: 'Vá para /piada para ver uma piada'
  });
});

// Rota que busca piadas
app.get('/piada', async (req, res) => {
  try {
    // Pede uma piada para a API pública
    const response = await axios.get('https://official-joke-api.appspot.com/random_joke');
    const piada = response.data;
    
    // Entrega a piada formatada
    res.json({
      pergunta: piada.setup,
      resposta: piada.punchline,
      tipo: piada.type
    });
  } catch (error) {
    res.json({ erro: 'Não consegui buscar a piada 😢' });
  }
});

// Liga o servidor
app.listen(3000, () => {
  console.log('🚀 Servidor funcionando em http://localhost:3000');
  console.log('🎭 Teste a piada em: http://localhost:3000/piada');
});
