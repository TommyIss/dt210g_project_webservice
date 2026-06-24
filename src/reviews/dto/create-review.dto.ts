import { IsInt, IsNotEmpty, IsString, Max, Min } from "class-validator";


export class CreateReviewDto {
    @IsInt({ message: 'Rating måste vara ett heltal'})
    @Min(1, {message: 'Rating måste vara minst 1.'})
    @Max(5, {message: 'Rating måste vara högst 5.'})
    rating!: number;

    @IsString({ message: 'Text måste vara en sträng'})
    @IsNotEmpty({ message: 'Text får inte vara tomt'})
    text!: string;

    @IsInt({ message: 'ObjectId måste vara ett heltal.'})
    objectId!: number;
}