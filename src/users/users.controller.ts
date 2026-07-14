import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  ValidationPipe,
} from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { CreateUserDto } from './dto/create-user-dto/create-user-dto';
import { UpdateUserDto } from './dto/update-user.dto/update-user.dto';
import { UserEntity } from './user-entity/user-entity';

@Controller('users')
export class UsersController {
  private users: UserEntity[] = [];
  @Get()
  findAll() {
    return this.users;
  }

  @Post()
  create(@Body(ValidationPipe) body: CreateUserDto) {
    const user = {
      id: uuid(),
      ...body,
    };

    this.users.push(user);
    return { message: 'user created successfully', data: user };
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException('User Not Found');
    }
    return user;
  }

  @Put(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body(ValidationPipe) body: UpdateUserDto,
  ): any {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException('User Not Found');
    }
    Object.assign(user, body);
    return {
      message: 'User updated successfully',
      data: user,
    };
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    const userIndex = this.users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
      throw new NotFoundException('User Not Found');
    }
    this.users.splice(userIndex, 1);
    return { message: 'User deleted successfully' };
  }
}
