import { model, Schema } from "mongoose";


const employeedSchema = new Schema({
    customerName: String,
    contactName: String,
    address: String,
    city: String,
    postalCode: String,
    country: String,

},
    { 
        timestamps: true,
    }
)

export const EmployeeModel = model("Employee", employeedSchema);