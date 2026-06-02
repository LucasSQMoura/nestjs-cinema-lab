import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { ProfileModule } from './profile/profile.module';
import { UserModule } from './user/user.module';
import { AddressModule } from './address/address.module';
import { AuthModule } from './auth/auth.module';
import { GeneroModule } from './genero/genero.module';
import { FilmeModule } from './filme/filme.module';
import { SalaModule } from './sala/sala.module';
import { SessaoModule } from './sessao/sessao.module';
import { IngressoModule } from './ingresso/ingresso.module';
import { LancheComboModule } from './lanche-combo/lanche-combo.module';
import { PedidoModule } from './pedido/pedido.module';

@Module({
  imports: [
    PrismaModule,
    ProfileModule,
    UserModule,
    AddressModule,
    AuthModule,
    GeneroModule,
    FilmeModule,
    SalaModule,
    SessaoModule,
    IngressoModule,
    LancheComboModule,
    PedidoModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}