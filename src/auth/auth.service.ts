import { Injectable, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async register(name: string, email: string, password: string) {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) throw new UnauthorizedException('Email já cadastrado');

    const hashed = await bcrypt.hash(password, 10);

    const user = await this.prisma.user.create({
      data: { name, email, password: hashed, profileId: await this.getDefaultProfileId() },
    });

    return { message: 'Usuário criado com sucesso', userId: user.id };
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Credenciais inválidas');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new UnauthorizedException('Credenciais inválidas');

    const payload = { sub: user.id, email: user.email, name: user.name };
    const access_token = this.jwtService.sign(payload);

    return {
      access_token,
      user: { id: user.id, name: user.name, email: user.email },
    };
  }

  async resetPassword(email: string, newPassword: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new NotFoundException('Email não encontrado');

    const hashed = await bcrypt.hash(newPassword, 10);
    await this.prisma.user.update({ where: { email }, data: { password: hashed } });

    return { message: 'Senha alterada com sucesso' };
  }

  private async getDefaultProfileId(): Promise<string> {
    let profile = await this.prisma.profile.findFirst({ where: { name: 'USER' } });
    if (!profile) {
      profile = await this.prisma.profile.create({ data: { name: 'USER' } });
    }
    return profile.id;
  }
}