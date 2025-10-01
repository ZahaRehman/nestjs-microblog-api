import { Controller, Get, Param, ParseIntPipe, Post, Body, Patch, Delete } from '@nestjs/common';
import { TweetService } from './tweet.service';
import { CreateTweetDto } from './dto/create-tweet.dto';
import { UpdateTweetDto } from './dto/update-tweet-dto';

@Controller('tweet')
export class TweetController {

    constructor(private tweetService: TweetService) {}
 
    @Get("/:user_id")
    public getTweet(@Param("user_id", ParseIntPipe) user_id: number) {
        return this.tweetService.getTweet(user_id);
    }

    @Post()
    public createTweet(@Body() createTweetDto: CreateTweetDto) {
        return this.tweetService.creatTweet(createTweetDto);
    }

    @Patch()
    public updateTweet(@Body() updateTweetDto: UpdateTweetDto) {
        return this.tweetService.updateTweet(updateTweetDto);
    }

    @Delete(":id")
    public deleteTweet(@Param("id", ParseIntPipe) id: number) {
        return this.tweetService.deleteTweet(id);
    }
}
 