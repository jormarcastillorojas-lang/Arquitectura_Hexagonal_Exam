// Domain/commands/Create_customer.commands.ts
import { CustomerAddress } from "../value-objects/address";
import { CustomerCity } from "../value-objects/city";
import { ContactName } from "../value-objects/contactname";
import { CustomerCountry } from "../value-objects/country";
import { CustomerCreatedAt } from "../value-objects/customer.created-at";
import { CustomerName } from "../value-objects/customername";
import { CustomerPostalCode } from "../value-objects/postalcode";

export class CreateCustomerCommand {
    constructor(
        public customerName: CustomerName,
        public contactName: ContactName,
        public address: CustomerAddress,
        public city: CustomerCity,
        public postalCode: CustomerPostalCode,
        public country: CustomerCountry,
        public createdAt: CustomerCreatedAt
    ) {}
}