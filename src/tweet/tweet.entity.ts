import { Hashtag } from "src/hashtag/hashtag.entity";
import { User } from "src/users/user.entity";
import { Column, PrimaryGeneratedColumn, Entity, ManyToOne, ManyToMany, JoinTable } from "typeorm";

@Entity()
export class Tweet {
    @PrimaryGeneratedColumn()
        id: number;

        @Column(
            {
                type: 'text',
                nullable: false,
            }
        )
        text: string;
        
        @Column(
            {
                type: 'text',
                nullable: true,
            }
        )
        image?:string;



        @ManyToOne(() => User, user => user.tweets)
        user: User;


        @ManyToMany(() => Hashtag, hashtag => hashtag.tweets)
        @JoinTable()
        hashtags: Hashtag[];

}