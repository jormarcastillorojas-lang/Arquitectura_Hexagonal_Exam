import { CreateEmployeeCommands } from "../../commands/create_employees.commands";
import { UpdateEmployeeCommands } from "../../commands/update-employees.command";
import { EmployeeId } from "../../Value-Objects/employee-id";

export abstract class EmployeeRepositoryPort{


abstract save( createEmployeeCommand: CreateEmployeeCommands ): Promise<void>;
abstract update( updatesEmployeeCommand:UpdateEmployeeCommands ): Promise<void>;
abstract delete( employeeid: EmployeeId ): Promise<void>;

         
}