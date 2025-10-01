import { Injectable, UnauthorizedException, forwardRef, Inject, BadRequestException} from '@nestjs/common';
import { AuthService } from 'src/auth/auth.service';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dtos/create-user.gto';
import { Profile } from 'src/profile/profile.entity';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly configService: ConfigService,


    @InjectRepository(Profile)
    private readonly profileRepository: Repository<Profile>,
  ) {}
  

  getUserById() {
  }

  getAllUsers() {
    const env= this.configService.get('ENV_MODE');
    console.log(env);
    return this.userRepository.find({
      relations: {
        'profile': true
      },
    });
  }

  public async deleteUser(user_id: number) {
    const result = await this.userRepository.delete(user_id);
    const profile = await this.profileRepository.delete(user_id);

    return "User deleted successfully";
  }


  public async createUser(userDto: CreateUserDto) { 
   let user= this.userRepository.create(userDto);
   return await this.userRepository.save(user);
  
  }


  public async FindUserById(id: number){
    let user = await this.userRepository.findOneBy({
      id
    })
    return user
  }
}
