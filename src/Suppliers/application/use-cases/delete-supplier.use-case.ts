import { SupplierRepositoryPort } from "../../Domain/ports/output/customer.repository.port"
import { SupplierId } from "../../Domain/Value-Objects/supplier-id"

interface UseCase {
    execute(  supplierId: string  ): Promise<void>
}

export class DeleteSupplierUseCase implements UseCase {
    
    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort
    ){}

    async execute(supplierId: string): Promise<void> {
        
        return this.supplierRepositoryPort.delete(new SupplierId(supplierId))
    }
}
