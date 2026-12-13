import { ManagerError } from "../../../common/errors/manager.error";
import { SupplierRepositoryPort } from "../../Domain/ports/output/customer.repository.port";
import { SupplierId } from "../../Domain/Value-Objects/supplier-id";
import { SupplierResponse } from "../dtos/responses/supplier.response";



interface UseCase {
    execute(supplierId: string): Promise<SupplierResponse | null>
}

export class FinOnesupplierByIdUseCase implements UseCase {

    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort
    ) { }

    async execute(supplierId: string): Promise<SupplierResponse | null> {
        const supplier = await this.supplierRepositoryPort.findOneById(new SupplierId(supplierId));

        if (!supplier) throw ManagerError.notFound("supplier no existe")

        return supplier.mapToPrimitive();
    }
}
