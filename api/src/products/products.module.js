const { Module } = require('@nestjs/common');
const { ProductsController } = require('./products.controller');
const { ProductsService } = require('./products.service');

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
})
class ProductsModule {}

module.exports = { ProductsModule };
