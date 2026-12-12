import { CreateEmployeeCommands } from "../../Domain/commands/Create_employees.commands";
import { EmployeeRepositoryPort } from "../../Domain/ports/output/employee.repository.port";
import { EmployeeBirthDate } from "../../Domain/Value-Objects/BirthDate";
import { EmployeeCreatedAt } from "../../Domain/Value-Objects/Employee.created-at";
import { EmployeFirstName } from "../../Domain/Value-Objects/FirstName";
import { EmployeLastName } from "../../Domain/Value-Objects/LastName";
import { EmployeeNotes } from "../../Domain/Value-Objects/Notes";
import { EmployeePhoto } from "../../Domain/Value-Objects/Photos";
import { CreateEmployeeRequest } from "../Dtos/Request/Create.employee.dto";


interface UseCase{
         execute(createEmployeeRequest:CreateEmployeeRequest): Promise<void>

}

export class CreateEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
       ){}

    async execute(createEmployeeRequest:CreateEmployeeRequest): Promise<void> {
        const { lastName, firtsName, birthDate, notes,photos,createdAt } = createEmployeeRequest;

        const command = new CreateEmployeeCommands(
            new EmployeLastName(lastName),
            new EmployeFirstName (firtsName),
            new EmployeeBirthDate(birthDate),
            new EmployeeNotes(notes),
            new EmployeePhoto(photos),
            new EmployeeCreatedAt(createdAt)

        );
        return this.employeeRepositoryPort.save(command)
    }
}