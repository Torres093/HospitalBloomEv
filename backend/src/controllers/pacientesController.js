import pacienteSchema from "../models/pacientes.js";

const pacientesController = {}; 

pacientesController.createPaciente = async (req, res) => {
    try {
        const pacientes = await pacientesModel.find()
        return res.status(200).json(pacientes)
    } catch (error) {
        return res.status(500).json({message: "internal server error"})
    }
}

pacientesController.insertPaciente = async (req, res) => {
    try {
        const {name, lastName, email, } = req.body
    } catch (error) {
        
    }
}