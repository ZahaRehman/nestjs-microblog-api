import { IsString, IsOptional, IsNotEmpty, MaxLength, MinLength, IsDate } from 'class-validator';

export class CreateProfileDto {

    
  @IsString()
  @IsOptional()
  gender: string;

  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  @MaxLength(100)
  @IsOptional()
  @MinLength(3, { message: 'Name must be at least 3 characters long' })
  firstName: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  @IsNotEmpty({ message: 'Name is required' })
  @MinLength(3, { message: 'Name must be at least 3 characters long' })
  lastName: string;


  @IsDate()
  @IsOptional()
  dateOfBirth: Date;

  @IsString()
  @IsOptional()
  bio: string;  


  @IsString()
  @IsOptional()
  profilePicture: string;




}