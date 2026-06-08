import { Schema } from "mongoose";
/*
patient_id
diagnosis
medications [{ medicineName }]
medicalNotes+
*/
const expedienteSchema = new Schema({
    patientId: {type: Number}, 
    diagnosis: {type: String}, 
    medications: {medicineName}, 
    medicalNotes: {type: String}

})