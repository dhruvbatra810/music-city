import type {StrcutureType} from "@/types";
import { SimpleCity } from "./simpleCity";
import * as THREE from "three";

type CityType = 'normal' | 'big'



export interface ICity{
    generateCity(data:StrcutureType[]):THREE.Mesh[]
}

export class CityFactory{

    private cityGenerator: ICity;
    constructor(type:CityType){
        if(type === 'normal'){
            this.cityGenerator = new SimpleCity();
        }else{

        }
    }

    generateCity(data:StrcutureType[]):THREE.Mesh[]{
        return this.cityGenerator.generateCity(data)
    }
}