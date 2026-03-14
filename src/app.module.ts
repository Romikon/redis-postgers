import { Module } from '@nestjs/common';
import { DatabaseModule } from './db/db.module';
import { RedisModule } from './redis/redis.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [DatabaseModule, RedisModule, ProductsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
