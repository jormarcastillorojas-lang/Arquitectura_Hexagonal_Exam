import { CreateEmployeeCommands } from "../../../../../Domain/commands/Create_employees.commands";
import { UpdateEmployeeCommands } from "../../../../../Domain/commands/Update-employees.command";
import { EmployeeRepositoryPort } from "../../../../../Domain/ports/output/employee.repository.port";
import { EmployeeId } from "../../../../../Domain/Value-Objects/Customer-id";
import { EmployeeModel } from "./models/employeed.model";



export class MongoEmployeedRepository implements EmployeeRepositoryPort{
         async save(createEmployeeCommand: CreateEmployeeCommands): Promise<void> {
                  const { LastName, FirstName ,BirthDate,Notes,Photos } = createEmployeeCommand;
                  
                          try {
                              const employee = await EmployeeModel.create({
                                    LastName: LastName.value,
                                    FirtsName: FirstName.value,
                                    BirthDate: BirthDate.value,
                                    Notes: Notes.value,
                                    Photos: Photos.value,


                              })
                      
                              await employee.save();
                          } catch (error) {
                              throw error;
                          }
         }
         update(updatesEmployeeCommand: UpdateEmployeeCommands): Promise<void> {
                  throw new Error("Method not implemented.");
         }
         delete(employeeID: EmployeeId): Promise<void> {
                  throw new Error("Method not implemented.");
         }

}