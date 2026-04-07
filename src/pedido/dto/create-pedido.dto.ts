import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt, ArrayNotEmpty, ArrayUnique } from 'class-validator';

export class CreatePedidoDto {
  @ApiProperty({ example: [1, 2] })
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  ingressosIds!: number[];

  @ApiProperty({ example: [1, 3] })
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  combosIds!: number[];
}