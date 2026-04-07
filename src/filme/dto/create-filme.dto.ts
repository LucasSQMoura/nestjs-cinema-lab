import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateFilmeDto {
  @ApiProperty({ example: 'Vingadores' })
  @IsString()
  @IsNotEmpty()
  titulo!: string;

  @ApiProperty({ example: 120 })
  @IsInt()
  duracao!: number;

  @ApiProperty({ example: '14' })
  @IsString()
  @IsNotEmpty()
  classificacaoEtaria!: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  generoId!: number;
}