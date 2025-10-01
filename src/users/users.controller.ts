import {Controller,Delete,Param,ParseIntPipe,Patch} from '@nestjs/common';

import { Get, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.gto';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) { }


  @Get()
  getUsers() {
    return this.usersService.getAllUsers();
  }

  @Post()
  createUser(@Body() user: CreateUserDto) {
    return this.usersService.createUser(user);
  }

  @Delete(":id")
  deleteUser(@Param("id", ParseIntPipe) id: number) {
    return this.usersService.deleteUser(id);
  } 

}
