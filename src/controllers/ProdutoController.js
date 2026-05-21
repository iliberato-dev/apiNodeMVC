const ModelProduto = require("../models/Produto");

module.exports = {

    // Listar todos os produtos
    async List(req, res) 
    {
        try {

           const produtos = await ModelProduto.findAll();
           return res.status(200).json(produtos);

        } catch (err) {
            console.error("Erro ao listar produtos:", err);
            res.status(500).json({ error: err.message });
        }
    },

    // Criar um novo produto
    async Create(req, res)
    {
        try {

            const produtos = await ModelProduto.create({
                 codigo: req.body.codigo,
                 descricao: req.body.descricao,
                 dataCriacao: new Date(),
                 dataAtualizacao: null
            });

            return res.status(201).json(produtos);
        } catch (err) {
            console.error("Erro ao criar produto:", err);
            res.status(500).json({ error: err.message });
        }
    },

    // Atualizar um produto existente
    async Update(req, res)
    {
        try {
            
            const prod = await ModelProduto.findByPk(req.body.codigo);

            if (prod) {
                prod.descricao = req.body.descricao;
                prod.dataAtualizacao = new Date();
                
                await prod.save();// Salva as alterações no banco de dados
            };

            return res.status(200).json(prod);

        } catch (err) {
            console.error("Erro ao atualizar produto:", err);
            res.status(500).json({ error: err.message });
        }
    },

    // Buscar um produto
    async GetOne(req, res) {

        try {
            const prod = await ModelProduto.findByPk(req.body.codigo);

            if (!prod)  return res.status(404).json({ error: "Produto não encontrado" });
                
            return res.status(200).json(prod);
            

        } catch (err) {
            console.error("Erro ao buscar produto:", err);
            res.status(500).json({ error: err.message });
        }
    },

    // Deletar um produto
    async Delete(req, res) {
         try {
            const prod = await ModelProduto.findByPk(req.body.codigo);

            if (!prod) return res.status(404).json({ error: "Produto não encontrado" });

            await prod.destroy(); // Deleta o produto do banco de dados

            return res.status(200).json({ message: "Produto deletado com sucesso" });
            
        } catch (err) {
            console.error("Erro ao deletar produto:", err);
            res.status(500).json({ error: err.message });
        }
    }
};