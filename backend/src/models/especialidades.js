import { Schema } from "mongoose";


/*
specialtyName
description
isAvailable
*/ 
const espcialidadeSchema = new Schema ({

    specialityName: {type: String}, 
    description: {type: String}, 
    isAvailable: {type: Boolean}
})
