import { EmployeeBirthDate } from "../../../../../Domain/Value-Objects/birth-date";
import { EmployeeId } from "../../../../../Domain/Value-Objects/employee-id";
import { EmployeeCreatedAt } from "../../../../../Domain/Value-Objects/employee.created-at";
import { Employees } from "../../../../../Domain/Value-Objects/employees";
import { EmployeFirstName } from "../../../../../Domain/Value-Objects/first-name";
import { EmployeLastName } from "../../../../../Domain/Value-Objects/last-name";
import { EmployeeNotes } from "../../../../../Domain/Value-Objects/notes";
import { EmployeePhoto } from "../../../../../Domain/Value-Objects/photos";

export class EmployeeMapper {

    static toDomain( data: {[key: string]: any} ): Employees{
        const { id, _id ,lastName,firstName,birthDate,notes,photos,createdAt } = data;
        return new Employees(
            new EmployeeId(id || _id),
            new EmployeLastName(lastName),
            new EmployeFirstName(firstName),
            new EmployeeBirthDate(birthDate),
            new EmployeeNotes(notes),
            new EmployeePhoto(photos),
            new EmployeeCreatedAt(createdAt),
        )
    }
}