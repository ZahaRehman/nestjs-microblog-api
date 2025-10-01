import { IsString, IsNotEmpty, IsOptional, IsInt, IsArray } from 'class-validator';

export class CreateTweetDto {

    @IsString()
    @IsNotEmpty({message: 'Text is required'})
    text: string;
    
    @IsString()
    @IsOptional()
    image?: string;


    @IsNotEmpty({message: 'UserId is required'} )
    UserId : number


    @IsOptional()
    @IsArray()
    hashtags: number[];

    
}