import { Controller, Get } from '@nestjs/common';
import { ProductService } from '../services/product.service';
import { Product } from '../entities/product.entity';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get('without-redis')
  async findAll(): Promise<Product[]> {
    return this.productService.findAll();
  }

  @Get('with-redis')
  async findAllWithRedis(): Promise<Product[]> {
    return this.productService.findAllWithRedis();
  }
}
