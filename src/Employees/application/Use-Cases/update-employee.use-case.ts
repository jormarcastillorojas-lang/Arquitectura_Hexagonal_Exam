import { EmployeeRepositoryPort } from "../../Domain/ports/output/employee.repository.port";
import { EmployeeBirthDate } from "../../Domain/Value-Objects/birth-date";
import { EmployeeCreatedAt } from "../../Domain/Value-Objects/employee.created-at";
import { EmployeeId } from "../../Domain/Value-Objects/employee-id";
import { EmployeFirstName } from "../../Domain/Value-Objects/first-name";
import { EmployeLastName } from "../../Domain/Value-Objects/last-name";
import { EmployeeNotes } from "../../Domain/Value-Objects/notes";
import { UpdateEmployeeRequest } from "../Dtos/Request/update.employee.request";
import { UpdateEmployeeCommands } from "../../Domain/commands/update-employees.command";
import { EmployeePhoto } from "../../Domain/Value-Objects/photos";



interface UseCase{
         execute(updateEmployeeRequest:UpdateEmployeeRequest): Promise<void>

}

export class UpdateEmployeeUseCase implements UseCase {
    
    constructor(
        private readonly employeeRepositoryPort: EmployeeRepositoryPort,
       ){}

    async execute(updateEmployeeRequest:UpdateEmployeeRequest): Promise<void> {
        const { id,lastName, firstName, birthDate, notes,photos,createdAt } = updateEmployeeRequest;

        const command = new UpdateEmployeeCommands(
            new EmployeeId(id),
            new EmployeLastName(lastName),
            new EmployeFirstName (firstName),
            new EmployeeBirthDate(birthDate),
            new EmployeeNotes(notes),
            new EmployeePhoto(photos),
            new EmployeeCreatedAt(createdAt)
        );
        return this.employeeRepositoryPort.update(command)
    }
}