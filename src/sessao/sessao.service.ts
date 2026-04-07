import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSessaoDto } from './dto/create-sessao.dto';
import { UpdateSessaoDto } from './dto/update-sessao.dto';

@Injectable()
export class SessaoService {
  constructor(private prisma: PrismaService) {}

  async create(createSessaoDto: CreateSessaoDto) {
    const { data, filmeId, salaId } = createSessaoDto;

    // 🔹 Buscar filme (para pegar duração)
    const filme = await this.prisma.filme.findUnique({
      where: { id: filmeId },
    });

    if (!filme) {
      throw new BadRequestException('Filme não encontrado');
    }

    const inicioNova = new Date(data);
    const fimNova = new Date(inicioNova.getTime() + filme.duracao * 60000);

    // 🔹 Buscar sessões da mesma sala
    const sessoes = await this.prisma.sessao.findMany({
      where: { salaId },
      include: { filme: true },
    });

    for (const sessao of sessoes) {
      const inicioExistente = new Date(sessao.data);
      const fimExistente = new Date(
        inicioExistente.getTime() + sessao.filme.duracao * 60000,
      );

      const conflito =
        inicioNova < fimExistente && fimNova > inicioExistente;

      if (conflito) {
        throw new BadRequestException(
          'Conflito de horário: já existe uma sessão nessa sala nesse período',
        );
      }
    }

    return this.prisma.sessao.create({
      data: {
        ...createSessaoDto,
        data: new Date(createSessaoDto.data),
      },
    });
  }

  findAll() {
    return this.prisma.sessao.findMany({
      include: {
        filme: true,
        sala: true,
      },
    });
  }

  findOne(id: number) {
    return this.prisma.sessao.findUnique({
      where: { id },
      include: {
        filme: true,
        sala: true,
      },
    });
  }

  update(id: number, updateSessaoDto: UpdateSessaoDto) {
    return this.prisma.sessao.update({
      where: { id },
      data: {
        ...updateSessaoDto,
        data: updateSessaoDto.data
          ? new Date(updateSessaoDto.data)
          : undefined,
      },
    });
  }

  remove(id: number) {
    return this.prisma.sessao.delete({
      where: { id },
    });
  }
}