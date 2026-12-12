import { CustomerAddress } from "../../../../../domain/value-objects/address";
import { CustomerCity } from "../../../../../domain/value-objects/city";
import { ContactName } from "../../../../../domain/value-objects/contactname";
import { CustomerCountry } from "../../../../../domain/value-objects/country";
import { Customer } from "../../../../../domain/value-objects/customer";
import { CustomerId } from "../../../../../domain/value-objects/customer-id";
import { CustomerCreatedAt } from "../../../../../domain/value-objects/customer.created-at";
import { CustomerName } from "../../../../../domain/value-objects/customername";
import { CustomerPostalCode } from "../../../../../domain/value-objects/postalcode";


export class CustomerMapper {

    static toDomain( data: {[key: string]: any} ): Customer{
        const { id, _id ,customerName,contactName,address,city,postalCode,country,createdAt } = data;
        return new Customer(
            new CustomerId(id || _id),
            new CustomerName(customerName),
            new ContactName(contactName),
            new CustomerAddress(address),
            new CustomerCity(city),
            new CustomerPostalCode(postalCode),
            new CustomerCountry(country),
            new CustomerCreatedAt(createdAt),
        )
    }
}