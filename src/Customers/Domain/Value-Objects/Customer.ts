import { CustomerAddress } from "./Address";
import { CustomerCity } from "./City";
import { ContactName } from "./ContactName";
import { CustomerCountry } from "./Country";
import { CustomerId } from "./Customer-id";
import { CustomerCreatedAt } from "./Customer.created-at";
import { CustomerName } from "./CustomerName";
import { CustomerPostalCode } from "./PostalCode";

export class Customers {
    public id: CustomerId;
    public customerName: CustomerName;
    public contactName: ContactName;
    public address: CustomerAddress;
    public city: CustomerCity;
    public postalCode: CustomerPostalCode;
    public country: CustomerCountry;
    public createdAt: CustomerCreatedAt

    constructor(
        id: CustomerId,
        customerName: CustomerName,
        contactName: ContactName,
        address: CustomerAddress,
        city: CustomerCity,
        postalCode: CustomerPostalCode,
        country: CustomerCountry,
        createAt: CustomerCreatedAt
    ) {
        this.id = id;
        this.customerName = customerName;
        this.contactName = contactName;
        this.address = address;
        this.city = city;
        this.postalCode = postalCode;
        this.country = country;
        this.createdAt= createAt
    }

    public maptoPrimitive() {
        return {
            id: this.id.value,
            customerName: this.customerName.value,
            contactName: this.contactName.value,
            address: this.address.value,
            city: this.city.value,
            postalCode: this.postalCode.value,
            country: this.country.value,
            createdAt: this.createdAt
        };
    }
}