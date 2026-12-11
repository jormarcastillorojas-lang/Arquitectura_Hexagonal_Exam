import { CustomerAddress } from "../../../../../Domain/Value-Objects/Address";
import { CustomerCity } from "../../../../../Domain/Value-Objects/City";
import { CustomerCountry } from "../../../../../Domain/Value-Objects/Country";
import { Customers } from "../../../../../Domain/Value-Objects/Customer";
import { CustomerId } from "../../../../../Domain/Value-Objects/Customer-id";
import { CustomerCreatedAt } from "../../../../../Domain/Value-Objects/Customer.created-at";
import { CustomerPostalCode } from "../../../../../Domain/Value-Objects/PostalCode";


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