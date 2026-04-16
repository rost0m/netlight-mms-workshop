const { Controller, Get, Param, NotFoundException } = require('@nestjs/common');
const { ProductsService } = require('./products.service');

const productsService = new ProductsService();

@Controller('products')
class ProductsController {
  @Get()
  findAll() {
    return productsService.findAll();
  }

  @Get(':id')
  findOne(id) {
    const product = productsService.findOne(id);
    if (!product) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return product;
  }
}

// @Param('id') applied manually — Babel legacy mode doesn't transform parameter decorators
Param('id')(ProductsController.prototype, 'findOne', 0);

module.exports = { ProductsController };
