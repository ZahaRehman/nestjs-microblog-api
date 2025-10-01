import { CreateTweetDto } from './dto/create-tweet.dto';
import { Repository } from 'typeorm';
import { Injectable, NotFoundException, Param, ParseIntPipe } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Tweet } from './tweet.entity';
import { HashtagService } from 'src/hashtag/hashtag.service';
import { UpdateTweetDto } from './dto/update-tweet-dto';

@Injectable()
export class TweetService {
    constructor(
        private readonly usersService: UsersService,
        private readonly hashtagService: HashtagService,
        @InjectRepository(Tweet) private readonly tweetRepository: Repository<Tweet>
    ) {}

    public async getTweet(user_id:number)
    {
        return await this.tweetRepository.find({
            where: {
                user: {
                    id: user_id
                }
            },
            relations: {
                user: true, hashtags: true
            }
        });
    }

    public async creatTweet(CreateTweetDto:CreateTweetDto)
    {
        const user = await this.usersService.FindUserById(CreateTweetDto.UserId);
        if(!user){
            throw new NotFoundException('User not found');
        }
        const hashtags = await this.hashtagService.findHashtagById(CreateTweetDto.hashtags);
        if(!hashtags){
            throw new NotFoundException('Hashtags not found');
        }
        const tweet = this.tweetRepository.create({...CreateTweetDto, user, hashtags});
        return await this.tweetRepository.save(tweet);
    } 


    public async updateTweet( updateTweetDto: UpdateTweetDto) {
        const tweet = await this.tweetRepository.findOne({
            where: { id: updateTweetDto.id },
            relations: { hashtags: true }
        });

        if(!tweet){
            throw new NotFoundException('Tweet not found');
        }

        tweet.text = updateTweetDto.text ?? tweet.text;
        tweet.image = updateTweetDto.image ?? tweet.image;

        if (Array.isArray(updateTweetDto.hashtags)) {
            const hashtags = await this.hashtagService.findHashtagById(updateTweetDto.hashtags);
            tweet.hashtags = hashtags;
        }

        return await this.tweetRepository.save(tweet);

    }   

    public async deleteTweet(id: number) {
        this.tweetRepository.delete(id);
        return {
            message: 'Tweet deleted successfully'
        }
    }

}
