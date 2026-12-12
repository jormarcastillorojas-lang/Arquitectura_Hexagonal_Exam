import { CreateCustomerCommand } from "../../domain/commands/create-customer.command";
import { CustomerRepositoryPort } from "../../domain/ports/output/customer.repository.port";
import { CustomerAddress } from "../../domain/value-objects/address";
import { CustomerCity } from "../../domain/value-objects/city";
import { ContactName } from "../../domain/value-objects/contactname";
import { CustomerCountry } from "../../domain/value-objects/country";
import { CustomerId } from "../../domain/value-objects/customer-id";
import { CustomerCreatedAt } from "../../domain/value-objects/customer.created-at";
import { CustomerName } from "../../domain/value-objects/customername";
import { CustomerPostalCode } from "../../domain/value-objects/postalcode";
import { CreateCustomerRequest } from "../dtos/request/create-customer.request";




interface UseCase {
    execute(  customerId: string  ): Promise<void>
}

export class DeleteCustomerUseCase implements UseCase {
    
    constructor(
        private readonly customerRepositoryPort: CustomerRepositoryPort
    ){}

    async execute(customerId: string): Promise<void> {
        
        return this.customerRepositoryPort.delete(new CustomerId(customerId))
    }
}
