import { CreateCustomerCommand } from "../../domain/commands/create-customer.command";
import { UpdateCustomerCommand } from "../../domain/commands/update-customer.command";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer.repository.port";
import { CustomerAddress } from "../../domain/value-objects/address";
import { CustomerCity } from "../../domain/value-objects/city";
import { ContactName } from "../../domain/value-objects/contactname";
import { CustomerCountry } from "../../domain/value-objects/country";
import { CustomerId } from "../../domain/value-objects/customer-id";
import { CustomerCreatedAt } from "../../domain/value-objects/customer.created-at";
import { CustomerName } from "../../domain/value-objects/customername";
import { CustomerPostalCode } from "../../domain/value-objects/postalcode";
import { UpdateCustomerRequest } from "../dtos/request/update-customer.request";




interface UseCase {
    execute(  updateCustomerRequest: UpdateCustomerRequest  ): Promise<void>
}

export class UpdateCustomerUseCase implements UseCase {
    
    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort
    ){}

    async execute(updateCustomerRequest: UpdateCustomerRequest): Promise<void> {
        const { customerId,customerName,contactName,address,country,city,postalCode, createdAt } = updateCustomerRequest;
        

        const command = new UpdateCustomerCommand(
            new CustomerId(customerId),
            new CustomerName(customerName),
            new ContactName(contactName),
            new CustomerAddress(address),
            new CustomerCountry(country),
            new CustomerCity(city),
            new CustomerPostalCode(postalCode),
            new CustomerCreatedAt(createdAt)
        );
        return this.customerRepositoryPort.update(command)
    }
}
