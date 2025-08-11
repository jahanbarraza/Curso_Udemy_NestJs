import { IsNotEmpty, IsString } from "class-validator";

export class CreateCatDto {
    @IsString()
    @IsNotEmpty()
    readonly brand: string;

    @IsString()
    @IsNotEmpty()
    readonly model: string;
}