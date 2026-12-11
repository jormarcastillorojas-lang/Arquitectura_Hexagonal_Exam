import { CreateEmployeeCommands } from "../../Domain/commands/Create_employees.commands";
import { EmployeeRepositoryPort } from "../../Domain/ports/output/employee.repository.port";
import { EmployeeBirthDate } from "../../Domain/Value-Objects/BirthDate";
import { EmployeeCreatedAt } from "../../Domain/Value-Objects/Employee.created-at";
import { EmployeFirstName } from "../../Domain/Value-Objects/FirstName";
import { EmployeLastName } from "../../Domain/Value-Objects/LastName";
import { EmployeeNotes } from "../../Domain/Value-Objects/Notes";
import { CreateEmployeeRequest } from "../Dtos/Request/Create.employee.dto";


interface UseCase{
         execute(createEmployeeRequest:CreateEmployeeRequest): Promise<void>

}

export class CreateEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
       ){}

    async execute(createEmployeeRequest:CreateEmployeeRequest): Promise<void> {
        const { LastName, FirtsName, BirthDate, Notes,CreatedAt } = createEmployeeRequest;

        const command = new CreateEmployeeCommands(
            new EmployeLastName(LastName),
            new EmployeFirstName (FirtsName),
            new EmployeeBirthDate(BirthDate),
            new EmployeeNotes(Notes),
            new EmployeeCreatedAt(CreatedAt)
        );
        return this.employeeRepositoryPort.save(command)
    }
}