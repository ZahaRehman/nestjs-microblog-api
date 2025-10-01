import { IsArray, IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";


export class UpdateTweetDto {
  @IsInt()
  @IsNotEmpty({message: 'Id is required'})
  id: number;

  @IsString()
  @IsOptional()
  text?: string;

  @IsString()
  @IsOptional()
  image?: string;

  @IsArray()
  @IsOptional()
  hashtags?: number[];
}
