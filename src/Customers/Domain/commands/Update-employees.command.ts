// Domain/commands/Create_customer.commands.ts
import { CustomerAddress } from "../Value-Objects/Address";
import { CustomerCity } from "../Value-Objects/City";
import { ContactName } from "../Value-Objects/ContactName";
import { CustomerCountry } from "../Value-Objects/Country";
import { CustomerId } from "../Value-Objects/Customer-id";
import { CustomerCreatedAt } from "../Value-Objects/Customer.created-at";
import { CustomerName } from "../Value-Objects/CustomerName";
import { CustomerPostalCode } from "../Value-Objects/PostalCode";

export class UpdateCustomerCommand {
    constructor(
        public CustomerId: CustomerId,
        public CustomerName: CustomerName,
        public ContactName: ContactName,
        public Address: CustomerAddress,
        public City: CustomerCity,
        public PostalCode: CustomerPostalCode,
        public Country: CustomerCountry,
        public CreatedAt: CustomerCreatedAt
    ) {}
}