import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';

@Injectable()
export class FilmeService {
  constructor(private prisma: PrismaService) {}

  create(data: CreateFilmeDto) {
    return this.prisma.filme.create({
      data,
      include: {
        genero: true,
      },
    });
  }

  findAll() {
    return this.prisma.filme.findMany({
      include: {
        genero: true,
      },
    });
  }

  findOne(id: number) {
    return this.prisma.filme.findUnique({
      where: { id },
      include: {
        genero: true,
      },
    });
  }

  update(id: number, data: UpdateFilmeDto) {
    return this.prisma.filme.update({
      where: { id },
      data,
      include: {
        genero: true,
      },
    });
  }

  remove(id: number) {
    return this.prisma.filme.delete({
      where: { id },
    });
  }
}