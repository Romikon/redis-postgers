import { DataSource, DataSourceOptions } from 'typeorm';
import { Product } from '../products/entities/product.entity';

export const dataSourceOptions: DataSourceOptions = ({
  type: 'postgres',
  host: 'localhost',
  port: 54321,
  username: 'admin',
  password: '123123',
  database: 'main',
  entities: [Product],
  migrations: [__dirname + '/../db/migrations/*{.ts,.js}'],
});

export const AppDataSource = new DataSource(dataSourceOptions);