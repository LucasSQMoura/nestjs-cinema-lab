import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';
import { UpdatePedidoDto } from './dto/update-pedido.dto';

@Injectable()
export class PedidoService {
  constructor(private prisma: PrismaService) {}

  async create(createPedidoDto: CreatePedidoDto) {
    const { ingressosIds, combosIds } = createPedidoDto;

    // 🔹 Buscar ingressos
    const ingressos = await this.prisma.ingresso.findMany({
      where: {
        id: { in: ingressosIds },
      },
    });

    // 🔹 Buscar combos
    const combos = await this.prisma.lancheCombo.findMany({
      where: {
        id: { in: combosIds },
      },
    });

    if (ingressos.length !== ingressosIds.length) {
      throw new BadRequestException('Algum ingresso não existe');
    }

    if (combos.length !== combosIds.length) {
      throw new BadRequestException('Algum combo não existe');
    }

    // 🔥 CALCULAR TOTAL
    const totalIngressos = ingressos.reduce(
      (sum, i) => sum + i.valorPago,
      0,
    );

    const totalCombos = combos.reduce(
      (sum, c) => sum + c.preco,
      0,
    );

    const valorTotal = totalIngressos + totalCombos;

    return this.prisma.pedido.create({
      data: {
        valorTotal,
        ingressos: {
          connect: ingressosIds.map((id) => ({ id })),
        },
        combos: {
          connect: combosIds.map((id) => ({ id })),
        },
      },
      include: {
        ingressos: true,
        combos: true,
      },
    });
  }

  findAll() {
    return this.prisma.pedido.findMany({
      include: {
        ingressos: true,
        combos: true,
      },
    });
  }

  findOne(id: number) {
    return this.prisma.pedido.findUnique({
      where: { id },
      include: {
        ingressos: true,
        combos: true,
      },
    });
  }

  update(id: number, updatePedidoDto: UpdatePedidoDto) {
    return this.prisma.pedido.update({
      where: { id },
      data: updatePedidoDto,
    });
  }

  remove(id: number) {
    return this.prisma.pedido.delete({
      where: { id },
    });
  }
}