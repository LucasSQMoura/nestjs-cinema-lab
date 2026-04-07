import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateSessaoDto {
  @ApiProperty({ example: '2026-06-01T20:00:00.000Z' })
  @IsDateString()
  @IsNotEmpty()
  data!: string;

  @ApiProperty({ example: 25.5 })
  @IsNumber()
  valorIngresso!: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  filmeId!: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  salaId!: number;
}