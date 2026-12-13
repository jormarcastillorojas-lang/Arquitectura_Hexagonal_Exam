import { PaginationDto } from "../../../../common/dtos/pagination.dto";
import { CreateSupplierCommand } from "../../commands/create-supplier.command";
import { UpdateSupplierCommand } from "../../commands/update-customer.command";
import { Supplier } from "../../Value-Objects/supplier";
import { SupplierId } from "../../Value-Objects/supplier-id";


export abstract class SupplierRepositoryPort{


abstract save( createsupplierCommand:CreateSupplierCommand ): Promise<void>;
abstract update( updatesupplierCommand:UpdateSupplierCommand ): Promise<void>;
abstract delete( supplierId: SupplierId ): Promise<void>;
abstract findOneById(supplierId:SupplierId): Promise<Supplier|null>
abstract findAll(paginationDto:PaginationDto): Promise<Supplier[]|null>

         
}