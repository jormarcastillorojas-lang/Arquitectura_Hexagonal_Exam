import { CreateCustomerCommand } from "../../domain/commands/create-customer.command";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer.repository.port";
import { CustomerAddress } from "../../domain/value-objects/address";
import { CustomerCity } from "../../domain/value-objects/city";
import { ContactName } from "../../domain/value-objects/contactname";
import { CustomerCountry } from "../../domain/value-objects/country";
import { CustomerCreatedAt } from "../../domain/value-objects/customer.created-at";
import { CustomerName } from "../../domain/value-objects/customername";
import { CustomerPostalCode } from "../../domain/value-objects/postalcode";
import { CreateCustomerRequest } from "../dtos/request/create-customer.request";




interface UseCase {
    execute(  createCustomerRequest: CreateCustomerRequest  ): Promise<void>
}

export class CreateCustomerUseCase implements UseCase {
    
    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort
    ){}

    async execute(createCustomerRequest: CreateCustomerRequest): Promise<void> {
        const { customerName,contactName,address,country,city,postalCode, createdAt } = createCustomerRequest;
        

        const command = new CreateCustomerCommand(
            new CustomerName(customerName),
            new ContactName(contactName),
            new CustomerAddress(address),
            new CustomerCountry(country),
            new CustomerCity(city),
            new CustomerPostalCode(postalCode),
            new CustomerCreatedAt(createdAt)
        );
        return this.customerRepositoryPort.save(command)
    }
}
