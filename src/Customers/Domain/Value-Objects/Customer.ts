import { CustomerAddress } from "./address";
import { CustomerCity } from "./city";
import { ContactName } from "./contactname";
import { CustomerCountry } from "./country";
import { CustomerId } from "./customer-id";
import { CustomerCreatedAt } from "./customer.created-at";
import { CustomerName } from "./customername";
import { CustomerPostalCode } from "./postalcode";

export class Customer {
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

    public mapToPrimitive() {
        return {
            id: this.id.value,
            customerName: this.customerName.value,
            contactName: this.contactName.value,
            address: this.address.value,
            city: this.city.value,
            postalCode: this.postalCode.value,
            country: this.country.value,
            createdAt: this.createdAt.value
        };
    }
}