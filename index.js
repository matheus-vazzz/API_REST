const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.json());

// Array de filmes
let filmes = [
    { id: 1, titulo: "Interestelar", diretor: "Christopher Nolan", ano: 2014, genero: "Ficcao", nota: 9.4 },
    { id: 2, titulo: "Clube da Luta", diretor: "David Fincher", ano: 1999, genero: "Drama", nota: 9.2 },
    { id: 3, titulo: "O Poderoso Chefao", diretor: "Francis Ford Coppola", ano: 1972, genero: "Crime", nota: 9.7 },
    { id: 4, titulo: "Matrix", diretor: "Lana e Lilly Wachowski", ano: 1999, genero: "Ficcao", nota: 9.1 },
    { id: 5, titulo: "Titanic", diretor: "James Cameron", ano: 1997, genero: "Romance", nota: 8.8 },
    { id: 6, titulo: "Vingadores Ultimato", diretor: "Anthony e Joe Russo", ano: 2019, genero: "Acao", nota: 8.9 },
    { id: 7, titulo: "Coringa", diretor: "Todd Phillips", ano: 2019, genero: "Drama", nota: 8.7 },
    { id: 8, titulo: "Toy Story", diretor: "John Lasseter", ano: 1995, genero: "Animacao", nota: 8.6 },
    { id: 9, titulo: "Invocacao do Mal", diretor: "James Wan", ano: 2013, genero: "Terror", nota: 8.5 },
    { id: 10, titulo: "La La Land", diretor: "Damien Chazelle", ano: 2016, genero: "Musical", nota: 8.4 }
];

// Validação
function validarFilme(filme) {
    const erros = [];

    if (!filme.titulo || filme.titulo.trim() === '') {
        erros.push('Título é obrigatório');
    }

    if (!filme.diretor || filme.diretor.trim() === '') {
        erros.push('Diretor é obrigatório');
    }

    if (filme.ano === undefined || filme.ano === null) {
        erros.push('Ano é obrigatório');
    } else if (typeof filme.ano !== 'number' || filme.ano <= 0) {
        erros.push('Ano deve ser um número válido');
    }

    if (!filme.genero || filme.genero.trim() === '') {
        erros.push('Gênero é obrigatório');
    }

    if (filme.nota === undefined || filme.nota === null) {
        erros.push('Nota é obrigatória');
    } else if (typeof filme.nota !== 'number' || filme.nota < 0 || filme.nota > 10) {
        erros.push('Nota deve estar entre 0 e 10');
    }

    return erros;
}

// Rota inicial
app.get('/', (req, res) => {
    res.json({ mensagem: 'API de Filmes funcionando!' });
});

// GET todos + filtros
app.get('/api/filmes', (req, res) => {
    const { genero, ordem, direcao, pagina = 1, limite = 10 } = req.query;

    let resultado = [...filmes];

    if (genero) {
        resultado = resultado.filter(f => f.genero.toLowerCase() === genero.toLowerCase());
    }

    if (ordem) {
        resultado.sort((a, b) => {
            if (ordem === 'titulo') {
                return direcao === 'desc'
                    ? b.titulo.localeCompare(a.titulo)
                    : a.titulo.localeCompare(b.titulo);
            }

            if (ordem === 'nota') {
                return direcao === 'desc'
                    ? b.nota - a.nota
                    : a.nota - b.nota;
            }

            return 0;
        });
    }

    const inicio = (pagina - 1) * limite;
    const fim = inicio + parseInt(limite);

    res.json({
        dados: resultado.slice(inicio, fim),
        paginacao: {
            pagina_atual: Number(pagina),
            itens_por_pagina: Number(limite),
            total_itens: resultado.length,
            total_paginas: Math.ceil(resultado.length / limite)
        }
    });
});

// GET por ID
app.get('/api/filmes/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const filme = filmes.find(f => f.id === id);

    if (!filme) {
        return res.status(404).json({ erro: 'Filme não encontrado' });
    }

    res.json(filme);
});

// POST
app.post('/api/filmes', (req, res) => {
    const novoFilme = req.body;

    const erros = validarFilme(novoFilme);

    if (erros.length > 0) {
        return res.status(400).json({ erros });
    }

    const novoId = filmes.length > 0 ? Math.max(...filmes.map(f => f.id)) + 1 : 1;

    const filmeCriado = { id: novoId, ...novoFilme };

    filmes.push(filmeCriado);

    res.status(201).json({
        mensagem: 'Filme criado com sucesso',
        filme: filmeCriado
    });
});

// PUT (atualiza tudo)
app.put('/api/filmes/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const filme = filmes.find(f => f.id === id);

    if (!filme) {
        return res.status(404).json({ erro: 'Filme não encontrado' });
    }

    const erros = validarFilme(req.body);

    if (erros.length > 0) {
        return res.status(400).json({ erros });
    }

    Object.assign(filme, req.body);

    res.json({
        mensagem: 'Filme atualizado com sucesso',
        filme
    });
});

// PATCH (atualização parcial)
app.patch('/api/filmes/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const filme = filmes.find(f => f.id === id);

    if (!filme) {
        return res.status(404).json({ erro: 'Filme não encontrado' });
    }

    const { titulo, diretor, ano, genero, nota } = req.body;

    if (titulo !== undefined) filme.titulo = titulo;
    if (diretor !== undefined) filme.diretor = diretor;
    if (ano !== undefined) filme.ano = ano;
    if (genero !== undefined) filme.genero = genero;
    if (nota !== undefined) filme.nota = nota;

    res.json({
        mensagem: 'Filme atualizado parcialmente',
        filme
    });
});

// DELETE
app.delete('/api/filmes/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = filmes.findIndex(f => f.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: 'Filme não encontrado' });
    }

    filmes.splice(index, 1);

    res.status(204).send();
});

// Servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});