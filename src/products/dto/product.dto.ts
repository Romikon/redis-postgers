import { IsString, IsNumber, IsPositive, Min, IsOptional, MaxLength } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsNumber()
  @IsPositive()
  price: number;

  @IsNumber()
  @Min(0)
  amount: number;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  weight?: number;
}