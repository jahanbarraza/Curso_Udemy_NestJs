import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';

import {CarsService} from '../cars/cars.service'

@Controller('cars')
export class CarsController {

    constructor(
        private readonly carsService: CarsService
        ){}



    @Get('')
    getAllCars() {
        return this.carsService.findAll();
    }

    @Get(':id')
    getCarById( @Param('id', ParseIntPipe) id : number){
       
        return this.carsService.findOneById(id)
    }

    @Post()
    createCar(@Body() body: any){
        return body;
    }

    @Put(':id')
    updateCar(
        @Param( 'id', ParseIntPipe) id : number,
        @Body() body: any
    ){
        return body;
    }

    @Delete(':id')
    deleteCar(@Param('id', ParseIntPipe) id: number ){

        return 'delete'

    }

}
