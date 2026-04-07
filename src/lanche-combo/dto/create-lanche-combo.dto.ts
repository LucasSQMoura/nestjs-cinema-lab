import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateLancheComboDto {
  @ApiProperty({ example: 'Combo Pipoca + Refrigerante' })
  @IsString()
  @IsNotEmpty()
  nome!: string;

  @ApiProperty({ example: 'Pipoca grande + Coca-Cola 700ml' })
  @IsString()
  @IsNotEmpty()
  descricao!: string;

  @ApiProperty({ example: 30.0 })
  @IsNumber()
  preco!: number;
}