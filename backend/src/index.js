const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('CRM + PDV + TEF API rodando');
});

app.listen(3001, () => console.log('Backend rodando na porta 3001'));
