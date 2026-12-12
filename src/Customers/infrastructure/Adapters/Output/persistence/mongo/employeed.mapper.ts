import { CustomerAddress } from "../../../../../domain/value-objects/address";
import { CustomerCity } from "../../../../../domain/value-objects/city";
import { CustomerCountry } from "../../../../../domain/value-objects/country";
import { Customers } from "../../../../../domain/value-objects/customer";
import { CustomerId } from "../../../../../domain/value-objects/customer-id";
import { CustomerCreatedAt } from "../../../../../domain/value-objects/customer.created-at";
import { CustomerPostalCode } from "../../../../../domain/value-objects/postalcode";


export class CustomerMapper {

    static toDomain( data: {[key: string]: any} ): Customers{
        const { id, _id ,CustomerName,ContactName,Address,City,PostalCode,Country,CreatedAt } = data;
        return new Customers(
            new CustomerId(id || _id),
            new CustomerName(CustomerName),
            new ContactName(ContactName),
            new CustomerAddress(Address),
            new CustomerCity(City),
            new CustomerPostalCode(PostalCode),
            new CustomerCountry(Country),
            new CustomerCreatedAt(CreatedAt),
        )
    }
}