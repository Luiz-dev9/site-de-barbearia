const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/cadastra', (req, res) => {
    const { nome, email, telefone, data, horario, servico } = req.body;

    if (!nome || !email || !telefone || !data || !servico || !horario) {
        return res.status(400).json({ error: "Preencha todos os campos" });
    }

    db.query(
        'INSERT INTO agendamentos (nome, email, telefone, data, horario, servico) VALUES (?, ?, ?, ?, ?, ?)',
        [nome, email, telefone, data, horario, servico],
        (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'Cadastro realizado com sucesso!', id: results.insertId });
        }
    );
});

app.listen(PORT, () => {
    console.log(`Conectado na porta ${PORT}`);
});
