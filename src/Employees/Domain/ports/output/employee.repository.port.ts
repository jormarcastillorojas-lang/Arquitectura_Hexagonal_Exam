import { CreateEmployeeCommands } from "../../commands/Create_employees.commands";
import { UpdateEmployeeCommands } from "../../commands/Update-employees.command";
import { EmployeeId } from "../../Value-Objects/Employee-id";

export abstract class EmployeeRepositoryPort{


abstract save( createEmployeeCommand: CreateEmployeeCommands ): Promise<void>;
abstract update( updatesEmployeeCommand:UpdateEmployeeCommands ): Promise<void>;
abstract delete( employeeId: EmployeeId ): Promise<void>;

         
}