const express = require('express');
const controllerProduto = require('../controllers/ProdutoController');

const routers = express.Router();

routers.get('/List', controllerProduto.List);

routers.post('/Create', controllerProduto.Create);

routers.post('/Update', controllerProduto.Update);

routers.get('/GetOne', controllerProduto.GetOne);

routers.post('/Delete', controllerProduto.Delete);

module.exports = routers;