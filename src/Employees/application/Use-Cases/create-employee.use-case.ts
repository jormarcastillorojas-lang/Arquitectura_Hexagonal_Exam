import { CreateEmployeeCommands } from "../../Domain/commands/create_employees.commands";
import { EmployeeRepositoryPort } from "../../Domain/ports/output/employee.repository.port";
import { EmployeeBirthDate } from "../../Domain/Value-Objects/birth-date";
import { EmployeeCreatedAt } from "../../Domain/Value-Objects/employee.created-at";
import { EmployeFirstName } from "../../Domain/Value-Objects/first-name";
import { EmployeLastName } from "../../Domain/Value-Objects/last-name";
import { EmployeeNotes } from "../../Domain/Value-Objects/notes";
import { EmployeePhoto } from "../../Domain/Value-Objects/photos";
import { CreateEmployeeRequest } from "../Dtos/Request/create.employee.request";


interface UseCase{
         execute(createEmployeeRequest:CreateEmployeeRequest): Promise<void>

}

export class CreateEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
       ){}

    async execute(createEmployeeRequest:CreateEmployeeRequest): Promise<void> {
        const { lastName, firstName, birthDate, notes,photos,createdAt } = createEmployeeRequest;

        const command = new CreateEmployeeCommands(
            new EmployeLastName(lastName),
            new EmployeFirstName (firstName),
            new EmployeeBirthDate(birthDate),
            new EmployeeNotes(notes),
            new EmployeePhoto(photos),
            new EmployeeCreatedAt(createdAt)

        );
        return this.employeeRepositoryPort.save(command)
    }
}