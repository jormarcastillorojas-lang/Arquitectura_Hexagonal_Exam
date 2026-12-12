import { CreateEmployeeCommands } from "../../../../../Domain/commands/create_employees.commands";
import { UpdateEmployeeCommands } from "../../../../../Domain/commands/update-employees.command";
import { EmployeeRepositoryPort } from "../../../../../Domain/ports/output/employee.repository.port";
import { EmployeeId } from "../../../../../Domain/Value-Objects/employee-id";
import { EmployeeModel } from "./models/employeed.model";



export class MongoEmployeedRepository implements EmployeeRepositoryPort{
         async save(createEmployeeCommand: CreateEmployeeCommands): Promise<void> {
                  const { lastName, firstName ,birthDate,notes,photos } = createEmployeeCommand;
                  
                          try {
                              const employee = await EmployeeModel.create({
                                    lastName: lastName.value,
                                    firstName: firstName.value,
                                    birthDate: birthDate.value,
                                    notes: notes.value,
                                    photos: photos.value,


                              })
                      
                              await employee.save();
                          } catch (error) {
                              throw error;
                          }
         }
         async update(updatesEmployeeCommand: UpdateEmployeeCommands): Promise<void> {
    const { id, lastName, firstName, birthDate, notes, photos } = updatesEmployeeCommand;

    try {
        const employee = await EmployeeModel.updateOne(
            { _id: id.value }, 
            {
                $set: {
                    lastName: lastName.value,
                    firstName: firstName.value,
                    birthDate: birthDate.value,
                    notes: notes.value,
                    photos: photos?.value,
                },
            }
        );

        if (employee.matchedCount === 0) {
            throw new Error("Empleado no encontrado");
        }
    } catch (error) {
        throw error;
    }
}
         async delete(employeeID: EmployeeId): Promise<void> {
                  try {
        const employee = await EmployeeModel.deleteOne({
            _id: employeeID.value, 
        });

        if (employee.deletedCount === 0) {
            throw new Error("Empleado no encontrado para eliminar");
        }
    } catch (error) {
        throw error;
    }
         }

}