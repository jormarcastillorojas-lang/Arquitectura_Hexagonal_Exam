export class UpdateEmployeeRequest {
         constructor(
                  public id: string,
                  public lastName: string,
                  public firstName: string,
                  public birthDate: string,
                  public notes: string,
                  public photos: string,
                  public createdAt: Date
         ) { }

         static validate(data: { [key: string]: any }): [string | undefined, UpdateEmployeeRequest | undefined] {
                  const { id, lastName, firstName, birthDate, notes, photos, createdAt } = data;

                  if (!lastName || typeof lastName !== "string" || lastName.trim().length === 0) return ["El Apellido es Obligatorio", undefined];
                  if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(lastName.trim())) return ["El apellido contiene caracteres no válidos", undefined];
                  if (!firstName || typeof firstName !== "string" || firstName.trim().length === 0) return ["El nombre (firstName) es obligatorio y debe ser un texto válido", undefined];
                  if (!birthDate) return ["Missing birthDate", undefined];
                  if (!notes || typeof notes !== "string" || notes.trim().length === 0) {
                           return ["Las notas (notes) son obligatorias", undefined];
                  }
                  if (notes.trim().length < 5 || notes.trim().length > 500) {
                           return ["Las notas (notes) deben tener entre 5 y 500 caracteres", undefined];
                  }
                  if (!photos) return ["Missing photos", undefined];
                  if (!createdAt) return ["Missing lastName", undefined];


                  return [undefined, new UpdateEmployeeRequest(id, lastName, firstName, birthDate, notes, photos, createdAt)];
         }
}