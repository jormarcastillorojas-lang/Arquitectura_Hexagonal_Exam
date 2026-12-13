import { CreateSupplierCommand } from "../../Domain/commands/create-supplier.command";
import { SupplierRepositoryPort } from "../../Domain/ports/output/customer.repository.port";
import { SupplierAddress } from "../../Domain/Value-Objects/address";
import { SupplierCity } from "../../Domain/Value-Objects/city";
import { SupplierContactName } from "../../Domain/Value-Objects/contact-name";
import { SupplierCountry } from "../../Domain/Value-Objects/country";
import { SupplierPhone } from "../../Domain/Value-Objects/phone";
import { SupplierPostalCode } from "../../Domain/Value-Objects/postal-code";
import { SupplierName } from "../../Domain/Value-Objects/supplier-name";
import { SupplierCreatedAt } from "../../Domain/Value-Objects/supplier.created-at";
import { CreateSupplierRequest } from "../dtos/request/create-supplier.request";


interface UseCase {
    execute(  createSupplierRequest: CreateSupplierRequest  ): Promise<void>
}

export class CreateSupplierUseCase implements UseCase {
    
    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort
    ){}

    async execute(createSupplierRequest: CreateSupplierRequest): Promise<void> {
        const { supplierName,contactName,address,country,city,postalCode,phone, createdAt } = createSupplierRequest;
        

        const command = new CreateSupplierCommand(
            new SupplierName(supplierName),
            new SupplierContactName(contactName),
            new SupplierAddress(address),
            new SupplierCountry(country),
            new SupplierCity(city),
            new SupplierPostalCode(postalCode),
            new SupplierPhone(phone),
            new SupplierCreatedAt(createdAt)
        );
        return this.supplierRepositoryPort.save(command)
    }
}
