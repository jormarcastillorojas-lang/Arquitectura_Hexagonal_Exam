import { PaginationDto } from '../../../common/dtos/pagination.dto';
import { ManagerError } from '../../../common/errors/manager.error';
import { SupplierRepositoryPort } from '../../Domain/ports/output/customer.repository.port';
import { SupplierResponse } from '../dtos/responses/supplier.response';


interface UseCase {
    execute(paginationDto: PaginationDto): Promise<SupplierResponse[] | null>
}

export class FindAllSuppliersUseCase implements UseCase {

    constructor(
        private readonly supplierRepositoryPort: SupplierRepositoryPort
    ) { }

    async execute(paginationDto: PaginationDto): Promise<SupplierResponse[] | null> {
        const suppliers = await this.supplierRepositoryPort.findAll(paginationDto);

        if (!suppliers) throw ManagerError.notFound("suppliers no existen");

        return suppliers.map((supplier) =>supplier.mapToPrimitive())
    }
}
