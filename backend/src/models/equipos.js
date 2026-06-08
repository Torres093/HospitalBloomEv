import { Schema } from "mongoose";
/*
equipmentName
description
brand
model
purchaseDate
maintenanceDate
location
image
status
isAvailable
*/
const equipoSchema = new Schema({
    equipmentName: {type: String}, 
    description: {type: String}, 
    brand: {type: String}, 
    model: {type: String}, 
    purchaseDate: {type: Date}, 
    maintenanceDate: {type: Date}, 
    location: {type: String}, 
    image: {type: String}, 
    status: {type: String}, 
    isAvailable: {type: Boolean}

})