import { EmployeeBirthDate } from "../Value-Objects/birth-date";
import { EmployeeCreatedAt } from "../Value-Objects/employee.created-at";
import { EmployeeId } from "../Value-Objects/employee-id";
import { EmployeFirstName } from "../Value-Objects/first-name";
import { EmployeLastName } from "../Value-Objects/last-name";
import { EmployeeNotes } from "../Value-Objects/notes";
import { EmployeePhoto } from "../Value-Objects/photos";

export class UpdateEmployeeCommands {
         constructor(
                  public id:EmployeeId,
                  public lastName:EmployeLastName,
                  public firstName: EmployeFirstName,
                  public birthDate: EmployeeBirthDate,
                  public notes: EmployeeNotes,
                  public photos:EmployeePhoto,
                  public createAt: EmployeeCreatedAt
         ){}
}