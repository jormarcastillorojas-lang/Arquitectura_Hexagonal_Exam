import { CreateCustomerCommand } from "../../commands/Create_employees.commands";
import { UpdateCustomerCommand } from "../../commands/Update-employees.command";
import { CustomerId } from "../../Value-Objects/Customer-id";


export abstract class EmployeeRepositoryPort{


abstract save( createCustomerCommand:CreateCustomerCommand ): Promise<void>;
abstract update( updateCustomerCommand:UpdateCustomerCommand ): Promise<void>;
abstract delete( customerId: CustomerId ): Promise<void>;

         
}