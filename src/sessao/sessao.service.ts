import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSessaoDto } from './dto/create-sessao.dto';
import { UpdateSessaoDto } from './dto/update-sessao.dto';

@Injectable()
export class SessaoService {
  constructor(private prisma: PrismaService) {}

  async create(createSessaoDto: CreateSessaoDto) {
    const { data, filmeId, salaId } = createSessaoDto;
    const filme = await this.prisma.filme.findUnique({ where: { id: filmeId } });
    if (!filme) throw new BadRequestException('Filme não encontrado');

    const inicioNova = new Date(data);
    const fimNova = new Date(inicioNova.getTime() + filme.duracao * 60000);

    const sessoes = await this.prisma.sessao.findMany({
      where: { salaId },
      include: { filme: true },
    });

    for (const sessao of sessoes) {
      const inicioExistente = new Date(sessao.data);
      const fimExistente = new Date(inicioExistente.getTime() + sessao.filme.duracao * 60000);
      if (inicioNova < fimExistente && fimNova > inicioExistente) {
        throw new BadRequestException('Conflito de horário nesta sala');
      }
    }

    return this.prisma.sessao.create({
      data: { ...createSessaoDto, data: new Date(createSessaoDto.data) },
    });
  }

  findAll() {
    return this.prisma.sessao.findMany({ include: { filme: true, sala: true } });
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
        data: updateSessaoDto.data ? new Date(updateSessaoDto.data) : undefined,
      },
    });
  }

  async remove(id: number) {
    // Verifica se existem ingressos vinculados antes de excluir
    const ingressosVinculados = await this.prisma.ingresso.findMany({
      where: { sessaoId: id }
    });

    if (ingressosVinculados.length > 0) {
      throw new BadRequestException('Não é possível excluir esta sessão, pois já existem ingressos vendidos para ela.');
    }

    return this.prisma.sessao.delete({ where: { id } });
  }
}