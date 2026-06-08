import { Schema } from "mongoose";


/*
name
lastName
email
password
birthDate
phone
address
bloodType
phoneEmergencyContacts [{ phone, nameEmergencyContact }]
profilePhoto
isVerified
loginAttempts
timeOut
*/ 
const pacienteSchema = new Schema({
  name: {type: String}, 
  lastName: {type: String}, 
  email: {type: String}, 
  password: {type: String}, 
  birthDate: {type: String}, 
  phone: {type: String}, 
  address: {type: String}, 
  bloodType: {type: String}, 
  phoneEmergencyContacts: {phone, nameEmergencyContact}, 
  profilePhoto: {type: String},
  isVerified: {type: Boolean}, 
  loginAttemps: {type: String}, 
  timeout: {type: String}
    
})

export default pacienteSchema; 