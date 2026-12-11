import { EmployeeBirthDate } from "../Value-Objects/BirthDate";
import { EmployeeCreatedAt } from "../Value-Objects/Employee.created-at";
import { EmployeeId } from "../Value-Objects/Employee-id";
import { EmployeFirstName } from "../Value-Objects/FirstName";
import { EmployeLastName } from "../Value-Objects/LastName";
import { EmployeeNotes } from "../Value-Objects/Notes";
import { EmployeePhoto } from "../Value-Objects/Photos";

export class UpdateEmployeeCommands {
         constructor(
                  public id:EmployeeId,
                  public LastName:EmployeLastName,
                  public FirstName: EmployeFirstName,
                  public BirthDate: EmployeeBirthDate,
                  public Notes: EmployeeNotes,
                  public Photos:EmployeePhoto,
                  public CreateAt: EmployeeCreatedAt
         ){}
}