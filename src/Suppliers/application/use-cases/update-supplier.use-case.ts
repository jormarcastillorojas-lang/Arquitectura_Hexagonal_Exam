import { UpdateSupplierCommand } from "../../Domain/commands/update-customer.command";
import { SupplierRepositoryPort } from "../../Domain/ports/output/customer.repository.port";
import { SupplierAddress } from "../../Domain/Value-Objects/address";
import { SupplierCity } from "../../Domain/Value-Objects/city";
import { SupplierContactName } from "../../Domain/Value-Objects/contact-name";
import { SupplierCountry } from "../../Domain/Value-Objects/country";
import { SupplierPhone } from "../../Domain/Value-Objects/phone";
import { SupplierPostalCode } from "../../Domain/Value-Objects/postal-code";
import { SupplierId } from "../../Domain/Value-Objects/supplier-id";
import { SupplierName } from "../../Domain/Value-Objects/supplier-name";
import { SupplierCreatedAt } from "../../Domain/Value-Objects/supplier.created-at";
import { UpdateSupplierRequest } from "../dtos/request/update-supplier.request";





interface UseCase {
    execute(  updateSupplierRequest: UpdateSupplierRequest  ): Promise<void>
}

export class UpdateSupplierUseCase implements UseCase {
    
    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort
    ){}

    async execute(updateSupplierRequest: UpdateSupplierRequest): Promise<void> {
        const { supplierId,supplierName,contactName,address,country,city,postalCode,phone, createdAt } = updateSupplierRequest;
        

        const command = new UpdateSupplierCommand(
            new SupplierId(supplierId),
            new SupplierName(supplierName),
            new SupplierContactName(contactName),
            new SupplierAddress(address),
            new SupplierCountry(country),
            new SupplierCity(city),
            new SupplierPostalCode(postalCode),
            new SupplierPhone(phone),
            new SupplierCreatedAt(createdAt)
        );
        return this.supplierRepositoryPort.update(command)
    }
}
