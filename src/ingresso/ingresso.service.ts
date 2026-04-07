import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIngressoDto } from './dto/create-ingresso.dto';
import { UpdateIngressoDto } from './dto/update-ingresso.dto';

@Injectable()
export class IngressoService {
  constructor(private prisma: PrismaService) {}

  async create(createIngressoDto: CreateIngressoDto) {
    const { sessaoId } = createIngressoDto;

    // 🔹 Buscar sessão + sala
    const sessao = await this.prisma.sessao.findUnique({
      where: { id: sessaoId },
      include: {
        sala: true,
        ingressos: true,
      },
    });

    if (!sessao) {
      throw new BadRequestException('Sessão não encontrada');
    }

    const totalIngressos = sessao.ingressos.length;
    const capacidade = sessao.sala.capacidade;

    // REGRA DE NEGÓCIO
    if (totalIngressos >= capacidade) {
      throw new BadRequestException(
        'Capacidade da sala atingida para esta sessão',
      );
    }

    return this.prisma.ingresso.create({
      data: createIngressoDto,
    });
  }

  findAll() {
    return this.prisma.ingresso.findMany({
      include: {
        sessao: {
          include: {
            filme: true,
            sala: true,
          },
        },
      },
    });
  }

  findOne(id: number) {
    return this.prisma.ingresso.findUnique({
      where: { id },
      include: {
        sessao: {
          include: {
            filme: true,
            sala: true,
          },
        },
      },
    });
  }

  update(id: number, updateIngressoDto: UpdateIngressoDto) {
    return this.prisma.ingresso.update({
      where: { id },
      data: updateIngressoDto,
    });
  }

  remove(id: number) {
    return this.prisma.ingresso.delete({
      where: { id },
    });
  }
}