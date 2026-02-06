const express = require('express');

const app = express();
const PORT = 3000;

// Middleware para permitir JSON
app.use(express.json());

// Rota principal
app.get('/', (req, res) => {
  res.json({
    mensagem: 'Backend simples rodando com sucesso 🚀',
    status: 'ok',
    autor: 'Seu backend em Node.js',
  });
});

// Inicializando o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);

});
