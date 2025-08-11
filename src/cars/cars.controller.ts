import { Body, Controller, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Post, Put} from '@nestjs/common';

import {CarsService} from '../cars/cars.service'
import { CreateCatDto } from './dtos/create-car.dto';
import { UpdateCarDto } from './dtos/update-cat.dto';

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
    getCarById( @Param('id', ParseUUIDPipe) id : string){
       
        return this.carsService.findOneById(id)
    }

    @Post()
    createCar(@Body() createCarDto: CreateCatDto){
        return this.carsService.create( createCarDto )
    }

    @Put(':id')
    updateCar(
        @Param( 'id', ParseUUIDPipe) id : string,
        @Body() updateCarDto: UpdateCarDto
    ){
        return updateCarDto;
    }

    @Delete(':id')
    deleteCar(@Param('id', ParseIntPipe) id: number ){

        return 'delete'

    }

}
