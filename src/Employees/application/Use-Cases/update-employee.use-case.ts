import { EmployeeRepositoryPort } from "../../Domain/ports/output/employee.repository.port";
import { EmployeeBirthDate } from "../../Domain/Value-Objects/BirthDate";
import { EmployeeCreatedAt } from "../../Domain/Value-Objects/Employee.created-at";
import { EmployeeId } from "../../Domain/Value-Objects/Employee-id";
import { EmployeFirstName } from "../../Domain/Value-Objects/FirstName";
import { EmployeLastName } from "../../Domain/Value-Objects/LastName";
import { EmployeeNotes } from "../../Domain/Value-Objects/Notes";
import { UpdateEmployeeRequest } from "../Dtos/Request/Update.employee.dto";
import { UpdateEmployeeCommands } from "../../Domain/commands/Update-employees.command";



interface UseCase{
         execute(updateEmployeeRequest:UpdateEmployeeRequest): Promise<void>

}

export class UpdateEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
       ){}

    async execute(updateEmployeeRequest:UpdateEmployeeRequest): Promise<void> {
        const { id,LastName, FirtsName, BirthDate, Notes,CreatedAt } = updateEmployeeRequest;

        const command = new UpdateEmployeeCommands(
            new EmployeeId(id),
            new EmployeLastName(LastName),
            new EmployeFirstName (FirtsName),
            new EmployeeBirthDate(BirthDate),
            new EmployeeNotes(Notes),
            new EmployeeCreatedAt(CreatedAt)
        );
        return this.employeeRepositoryPort.update(command)
    }
}