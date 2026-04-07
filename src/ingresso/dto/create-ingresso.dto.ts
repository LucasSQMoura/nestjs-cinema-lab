import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateIngressoDto {
  @ApiProperty({ example: 'Inteira' })
  @IsString()
  @IsNotEmpty()
  tipo!: string;

  @ApiProperty({ example: 25.5 })
  @IsNumber()
  valorPago!: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  sessaoId!: number;
}