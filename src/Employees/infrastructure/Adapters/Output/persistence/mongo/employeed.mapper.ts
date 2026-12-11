import { EmployeeBirthDate } from "../../../../../Domain/Value-Objects/BirthDate";
import { EmployeeId } from "../../../../../Domain/Value-Objects/Employee-id";
import { EmployeeCreatedAt } from "../../../../../Domain/Value-Objects/Employee.created-at";
import { Employees } from "../../../../../Domain/Value-Objects/Employees";
import { EmployeFirstName } from "../../../../../Domain/Value-Objects/FirstName";
import { EmployeLastName } from "../../../../../Domain/Value-Objects/LastName";
import { EmployeeNotes } from "../../../../../Domain/Value-Objects/Notes";
import { EmployeePhoto } from "../../../../../Domain/Value-Objects/Photos";

export class EmployeeMapper {

    static toDomain( data: {[key: string]: any} ): Employees{
        const { id, _id ,LastName,FirstName,BirthDate,Notes,Photos,CreatedAt } = data;
        return new Employees(
            new EmployeeId(id || _id),
            new EmployeLastName(LastName),
            new EmployeFirstName(FirstName),
            new EmployeeBirthDate(BirthDate),
            new EmployeeNotes(Notes),
            new EmployeePhoto(Photos),
            new EmployeeCreatedAt(CreatedAt),
        )
    }
}