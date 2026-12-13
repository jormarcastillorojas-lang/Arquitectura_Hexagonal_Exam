import { model, Schema } from "mongoose";


const supplierSchema = new Schema({
    supplierid:String,
    supplierName: String,
    contactName: String,
    address: String,
    city: String,
    postalCode: String,
    phone: String,
    country: String,

},
    { 
        timestamps: true,
    }
)

export const SupplierModel = model("Supplier", supplierSchema);