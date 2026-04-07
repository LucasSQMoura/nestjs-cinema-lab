import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { LancheComboService } from './lanche-combo.service';
import { CreateLancheComboDto } from './dto/create-lanche-combo.dto';
import { UpdateLancheComboDto } from './dto/update-lanche-combo.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('lanches-combos')
@Controller('lanches-combos')
export class LancheComboController {
  constructor(private readonly lancheComboService: LancheComboService) {}

  @Post()
  create(@Body() createLancheComboDto: CreateLancheComboDto) {
    return this.lancheComboService.create(createLancheComboDto);
  }

  @Get()
  findAll() {
    return this.lancheComboService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lancheComboService.findOne(Number(id));
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateLancheComboDto: UpdateLancheComboDto,
  ) {
    return this.lancheComboService.update(Number(id), updateLancheComboDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lancheComboService.remove(Number(id));
  }
}