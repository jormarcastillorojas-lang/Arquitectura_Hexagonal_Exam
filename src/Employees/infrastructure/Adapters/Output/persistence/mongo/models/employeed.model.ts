import { model, Schema } from "mongoose";


const employeedSchema = new Schema({
     id:String,
     lastName: String,
     firstName: String,
     birthDate: String,
     notes: String,
     photos: String
},
    { 
        timestamps: true,
    }
)

export const EmployeeModel = model("Employee", employeedSchema);