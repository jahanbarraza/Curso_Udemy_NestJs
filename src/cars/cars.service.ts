import { Injectable, NotFoundException } from '@nestjs/common';
import {Car} from './interfaces/car.interface'
import {v4 as uuid } from 'uuid'
import { CreateCatDto, UpdateCarDto } from './dtos';

@Injectable()
export class CarsService {

    private cars: Car[] = [
        {
            id: uuid(),
            brand: 'Toyota',
            model: 'Corolla'
        },
        {
            id: uuid(),
            brand:'Honda',
            model:'Civic'
        },
        {
            id: uuid(),
            brand:'Jeep',
            model:'Chevrolet'
        }
    ]

    findAll(){
        return this.cars
    }

    findOneById(id:string){
        const car = this.cars.find( car => car.id === id)
        if ( !car ) {
            throw new NotFoundException(`The id ${id} no Found`)
        }
        return car
    }

    create( createCarDto : CreateCatDto){

        const car: Car = {
            id: uuid(),
            ...createCarDto

        }
        this.cars.push( car )

        return car 

    }

    update(id:string, updateCarDto: UpdateCarDto){
        
    }

    delete(){
        
    }
}
