import { PaginationDto } from "../../../../../../common/dtos/pagination.dto";
import { ManagerError } from "../../../../../../common/errors/manager.error";
import { CreateSupplierCommand } from "../../../../../Domain/commands/create-supplier.command";
import { UpdateSupplierCommand } from "../../../../../Domain/commands/update-customer.command";
import { SupplierRepositoryPort } from "../../../../../Domain/ports/output/customer.repository.port";
import { Supplier } from "../../../../../Domain/Value-Objects/supplier";
import { SupplierId } from "../../../../../Domain/Value-Objects/supplier-id";
import { SupplierModel } from "./models/supplier.model";
import { SupplierMapper } from "./supplier.mapper";
;



export class MongoSupplierRepository implements SupplierRepositoryPort {
    async save(createsupplierCommand: CreateSupplierCommand): Promise<void> {
        const { supplierName, contactName, address, city, postalCode, phone,country,createdAt } = createsupplierCommand;

        try {
            const supplier = await SupplierModel.create({
                supplierName: supplierName.value,
                contactName: contactName.value,
                address: address.value,
                city: city.value,
                postalCode: postalCode.value,
                phone: phone.value,
                country: country.value,
                createdAt:createdAt.value


            })

            await supplier.save();
        } catch (error) {
            throw error;
        }
    }
    async update(updatesupplierCommand: UpdateSupplierCommand): Promise<void> {
        const { supplierid, supplierName, contactName, address, city, postalCode,phone, country,createdAt } = updatesupplierCommand;
        try {
            const updatesupplier = await SupplierModel.findOneAndUpdate(
                { _id: supplierid.value },
                {
                    $set: {
                        supplierName: supplierName.value,
                        contactName: contactName.value,
                        address: address.value,
                        city: city.value,
                        postalCode: postalCode.value,
                        country: country.value,
                        phone: phone.value,
                        createdAt: createdAt.value
                    }
                }

            )
            if(!updatesupplier){throw ManagerError.badRequest("No se encontre al usuario a actualizar")}
        } catch (error) {
            throw ManagerError.badRequest(" No se encontro al usuario a borrar");
        }
    }
    async delete(supplierId: SupplierId): Promise<void> {
        
        try {
            const deletesupplier = await SupplierModel.findByIdAndDelete(supplierId.value)
            if(!deletesupplier) {throw ManagerError.badRequest("Usuario no encontrado")} 
        } catch (error) {
            throw error
        }

    }
    async findOneById(supplierId:SupplierId): Promise<Supplier | null> {

        try {
            const supplier = await SupplierModel.findById(supplierId.value)

            if (!supplier) return null;

            return SupplierMapper.toDomain(supplier)

        } catch (error) {
            throw ManagerError.badRequest("Usuario no encontrado")
        }
    }
    async findAll(paginationDto: PaginationDto): Promise<Supplier[] | null> {
        const suppliers = await SupplierModel.find()

        return suppliers.map((supplier): Supplier=>SupplierMapper.toDomain(supplier))
    }






}