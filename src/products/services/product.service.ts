import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Redis } from 'ioredis';
import { Product } from '../entities/product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    @Inject('REDIS_CLIENT') private readonly redis: Redis,
  ) {}

  getHello(): string {
    return 'Hello World!';
  }

  async findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }

  async findAllWithRedis(): Promise<Product[]> {
    const cachedProducts = await this.redis.get('products');

    if (cachedProducts) {
      return JSON.parse(cachedProducts);
    }

    const products = await this.productRepository.find();

    await this.redis.set('products', JSON.stringify(products), 'EX', 10);

    return products;
  }
}
