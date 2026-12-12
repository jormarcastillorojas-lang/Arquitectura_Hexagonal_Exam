import { PaginationDto } from "../../../../../../common/dtos/pagination.dto";
import { ManagerError } from "../../../../../../common/errors/manager.error";
import { CreateCustomerCommand } from "../../../../../domain/commands/create-customer.command";
import { UpdateCustomerCommand } from "../../../../../domain/commands/update-customer.command";
import { CustomerRepositoryPort } from "../../../../../domain/ports/output/customer.repository.port";
import { Customer } from "../../../../../domain/value-objects/customer";
import { CustomerId } from "../../../../../domain/value-objects/customer-id";
import { CustomerMapper } from "./customer.mapper";
import { CustomerModel } from "./models/customer.model";



export class MongoCustomerRepository implements CustomerRepositoryPort {
    async save(createCustomerCommand: CreateCustomerCommand): Promise<void> {
        const { customerName, contactName, address, city, postalCode, country } = createCustomerCommand;

        try {
            const customer = await CustomerModel.create({
                customerName: customerName.value,
                contactName: contactName.value,
                address: address.value,
                city: city.value,
                postalCode: postalCode.value,
                country: country.value


            })

            await customer.save();
        } catch (error) {
            throw error;
        }
    }
    async update(updateCustomerCommand: UpdateCustomerCommand): Promise<void> {
        const { customerId, customerName, contactName, address, city, postalCode, country } = updateCustomerCommand;
        try {
            const updateCustomer = await CustomerModel.findOneAndUpdate(
                { _id: customerId.value },
                {
                    $set: {
                        customerName: customerName.value,
                        contactName: contactName.value,
                        address: address.value,
                        city: city.value,
                        postalCode: postalCode.value,
                        country: country.value,
                    }
                }

            )
            if(!updateCustomer){throw ManagerError.badRequest("No se encontre al usuario a actualizar")}
        } catch (error) {
            throw ManagerError.badRequest(" No se encontro al usuario a borrar");
        }
    }
    async delete(customerId: CustomerId): Promise<void> {
        
        try {
            const deletecustomer = await CustomerModel.findByIdAndDelete(customerId.value)
            if(!deletecustomer) {throw ManagerError.badRequest("Usuario no encontrado")} 
        } catch (error) {
            throw error
        }

    }
    async findOneById(customerId: CustomerId): Promise<Customer | null> {

        try {
            const customer = await CustomerModel.findById(customerId.value)

            if (!customer) return null;

            return CustomerMapper.toDomain(customer)

        } catch (error) {
            throw ManagerError.badRequest("Usuario no encontrado")
        }
    }
    async findAll(paginationDto: PaginationDto): Promise<Customer[] | null> {
        const customers = await CustomerModel.find()

        return customers.map((customer): Customer=>CustomerMapper.toDomain(customer))
    }






}