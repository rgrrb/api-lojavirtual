const express = require('express');

const app = express();

app.use(express.json());

const porta = 8000;

app.get('/api', (req, res) =>{
   return res.send("CONECTADA A API")
});

app.listen(porta, ()=> {
    return console.log(`Servidor rodando em http://localhost:${porta}`);
})