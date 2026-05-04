import express from 'express';
import pool from './db.js';

const app = express();
app.use(express.json());

// =======================================
// ROTA DE LISTAGEM (READ)
// =======================================
app.get('/livros', async (req, res) => {
    try {
        // Executamos a query SQL
        const resultado = await pool.query('SELECT * FROM livros');
        return res.json(resultado.rows);
    } catch (err) {
        return res.status(500).json({ erro: "Erro no banco de dados" });
    }
});

// =======================================
// ROTA DE BUSCA FILTRADA
// =======================================

app.get('/livros/:id', async (req, res) => {

    const { id } = req.params

    try {
        // Executamos a query SQL
        const resultadoFiltrado = await pool.query('SELECT * FROM livros WHERE id = $1', [id]);
        return res.json(resultadoFiltrado.rows);
    } catch (err) {
        return res.status(500).json({ erro: "Erro na busca filtrada do livro" });
    }
});

// =======================================
// ROTA DE CRIAÇÃO (CREATE)
// =======================================
app.post('/livros', async (req, res) => {
    const { titulo, autor, ano_publicacao, disponivel } = req.body;
    try {
        const novoLivro = await pool.query(
            'INSERT INTO livros (titulo, autor, ano_publicacao, disponivel) VALUES ($1, $2, $3, $4) RETURNING *',
            [titulo, autor, ano_publicacao, disponivel]
        );
        return res.status(201).json(novoLivro.rows[0]);
    } catch (err) {
        return res.status(500).json({ erro: "Erro ao salvar" });
    }
});

// =======================================
// ROTA DE DESTRUIÇÃO (DELETE)
// =======================================
app.delete('/livros/:id', async (req, res) => {

    const { id } = req.params

    try {
        await pool.query('DELETE FROM livros WHERE id = $1', [id])
        res.json({ mensage: "Livro deletado gg" })
        res.status(204).send()
    } catch (err) {
        return res.status(500).json({ erro: "Erro ao deletar" });
    }
    })

// =======================================
// ROTA DE ATUALIZAÇÃO (PUSH)
// =======================================

app.put('/livros/:id', async (req, res) => {

    const { id } = req.params 
    const { titulo, autor, ano_publicacao, disponivel } = req.body;

    try {
        const atualizar = await pool.query('UPDATE livros SET titulo = $1, autor = $2, ano_publicacao = $3, disponivel = $4 WHERE id = $5', [titulo, autor, ano_publicacao, disponivel, id])
        res.json(atualizar.rows[0])
    } catch (err) {
        return res.status(500).json({ erro: "Erro ao atualizar" });
}})

app.listen(3333, () => console.log("Servidor rodando na porta 3333"));
