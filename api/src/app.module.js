const { Module } = require('@nestjs/common');
const { ProductsModule } = require('./products/products.module');

@Module({
  imports: [ProductsModule],
})
class AppModule {}

module.exports = { AppModule };
