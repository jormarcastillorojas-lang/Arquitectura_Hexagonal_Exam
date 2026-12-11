import { EmployeeBirthDate } from "../Value-Objects/BirthDate";
import { EmployeeCreatedAt } from "../Value-Objects/Employee.created-at";
import { EmployeeNotes } from "../Value-Objects/Notes";
import { EmployeFirstName } from "../Value-Objects/FirstName";
import { EmployeLastName } from "../Value-Objects/LastName";
import { EmployeePhoto } from "../Value-Objects/Photos";

export class CreateEmployeeCommands {
         constructor(
                  public LastName:EmployeLastName,
                  public FirstName: EmployeFirstName,
                  public BirthDate: EmployeeBirthDate,
                  public Notes: EmployeeNotes,
                  public Photos:EmployeePhoto,
                  public CreateAt: EmployeeCreatedAt
         ){}
}