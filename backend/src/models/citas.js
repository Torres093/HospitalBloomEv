import { Schema } from "mongoose";
/**
 * patient_id
  specialty_id
appointmentDate
reason
status
observation
 * 
 * 
 */
const citaSchema = new Schema({

    pacienteId: {type: Number}, 
    specialityId: {type: Number}, 
    appointmentDate: {type: Date},
    reasons: {type: String}, 
    status: {type: String}, 
    observation: {type: String}
})