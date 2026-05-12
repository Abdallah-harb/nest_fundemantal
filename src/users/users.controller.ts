import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';

import { CreateUserDto } from './dto/create-user-dto/create-user-dto';
import { UpdateUserDto } from './dto/update-user.dto/update-user.dto';

@Controller('users')
export class UsersController {
  @Get()
  findAll() {
    return 'This action returns all users';
  }
  @Post()
  create(@Body() body: CreateUserDto) {
    return body;
  }
  @Get(':id')
  findOne(@Param('id') id: number) {
    return 'This action returns a user by id is : ' + id;
  }
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateUserDto,
  ): any {
    return { message: 'user id is updated is : ' + id, data: body };
  }
  @Delete(':id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return 'user deleted is ' + id;
  }
}
