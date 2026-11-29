import { IsNotEmpty, IsString, IsEmail } from "class-validator"

export class CreateUserDTO {
    @IsNotEmpty()
    @IsString()
    userId: string;
    @IsNotEmpty()
    @IsString()
    userName: string;
    @IsNotEmpty()
    @IsString()
    dateOfBirth: string;
    @IsNotEmpty()
    @IsEmail()
    email: string
}