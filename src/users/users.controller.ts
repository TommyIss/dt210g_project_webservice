import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AdminGuard } from 'src/auth/admin.guard';
import { AdminOrOwnerGuard } from 'src/auth/admin-owner.guard';
import { AuthGuard } from '@nestjs/passport';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() body: CreateUserDto) {
    return this.usersService.create(body);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'), AdminGuard)
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'), AdminOrOwnerGuard)
  findOne(@Param('id') id: number) {
    return this.usersService.findOne(id);
  }

  // Uppdatera
  @Patch(':id')
  @UseGuards(AuthGuard('jwt'), AdminOrOwnerGuard)
  update(@Param('id') id: number, @Body() body: UpdateUserDto) {
    return this.usersService.update(id, body);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), AdminOrOwnerGuard)
  remove(@Param('id') id: number) {
    return this.usersService.remove(id);
  }
}
