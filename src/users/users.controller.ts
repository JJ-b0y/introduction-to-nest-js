import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CreateUserDTO } from './DTO/createUser.dto.js';

@Controller('users')
export class UsersController {

    dummyUsers = [
        {
            userId: "0",
            userName: "John Doe",
            dateOfBirth: "12-12-1979",
            email: "john.doe@yahoo.com"
        },
        {
            userId: "1",
            userName: "Jane Doe",
            dateOfBirth: "11-11-1989",
            email: "jane.doe@yahoo.com"
        },
        {
            userId: "2",
            userName: "Jack Doe",
            dateOfBirth: "10-10-1999",
            email: "jack.doe@yahoo.com"
        },
        {
            userId: "3",
            userName: "Jude Doe",
            dateOfBirth: "09-09-2009",
            email: "jude.doe@yahoo.com"
        },
        {
            userId: "4",
            userName: "Janet Doe",
            dateOfBirth: "08-08-2019",
            email: "janet.doe@yahoo.com"
        },
    ];

    @Get()
    getAllUsers() {
        return this.dummyUsers;
    }

    @Get('query')
    getUserByDOB(@Query('dob') dob: string) {
        console.log("DOB: ", dob);
        const user = this.dummyUsers.find((dummyUser) => dummyUser.dateOfBirth === dob);

        return user;
    }

    @Get(':id')
    getUserByUserId(@Param('id') id: string) {
        return `You requested for User with the ID: ${id}`;
    }

    @Post()
    createUser(@Body() userPayload: CreateUserDTO) {
        return "User was created successfully";
    }
}
