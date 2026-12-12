export class CreateEmployeeRequest {
         constructor(
                  public lastName: string,
                  public firstName: string,
                  public birthDate: string,
                  public notes: string,
                  public photos: string,
                  public createdAt: Date
         ) { }

         static validate(data: { [key: string]: any }): [string | undefined, CreateEmployeeRequest | undefined] {
                  const { lastName, firstName, birthDate, notes, photos, createdAt } = data;

                  if (!lastName || typeof lastName !== "string" || lastName.trim().length === 0) return ["El Apellido es Obligatorio", undefined];
                  if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(lastName.trim())) return ["El apellido contiene caracteres no válidos", undefined];
                  if (!firstName || typeof firstName !== "string" || firstName.trim().length === 0) return ["El nombre (FirtsName) es obligatorio y debe ser un texto válido", undefined];
                  if (!birthDate) return ["Missing BirthDate", undefined];
                  if (!notes || typeof notes !== "string" || notes.trim().length === 0) {
                           return ["Las notas (Notes) son obligatorias", undefined];
                  }
                  if (notes.trim().length < 5 || notes.trim().length > 500) {
                           return ["Las notas (Notes) deben tener entre 5 y 500 caracteres", undefined];
                  }
                  if (!photos) return ["Missing Photos", undefined];
                  if (!createdAt) return ["Missing CreatedAt", undefined];

                  return [undefined, new CreateEmployeeRequest(lastName, firstName, birthDate, notes, photos, createdAt)];
         }
}