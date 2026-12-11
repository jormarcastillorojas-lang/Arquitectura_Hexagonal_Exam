import { model, Schema } from "mongoose";


const employeedSchema = new Schema({
     LastName: String,
     FirtsName: String,
     BirthDate: String,
     Notes: String,
     Photos: String
},
    { 
        timestamps: true,
    }
)

export const EmployeeModel = model("Employee", employeedSchema);