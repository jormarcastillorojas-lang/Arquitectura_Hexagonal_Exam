export class UpdateEmployeeRequest {
         constructor(
                  public id: string,
                  public LastName: string,
                  public FirtsName: string,
                  public BirthDate: string,
                  public Notes: string,
                  public Photos: string,
                  public CreatedAt: Date
         ) { }

         static validate(data: { [key: string]: any }): [string | undefined, UpdateEmployeeRequest | undefined] {
                  const { id, LastName, FirtsName, BirthDate, Notes, Photos, CreatedAt } = data;

                  if (!LastName || typeof LastName !== "string" || LastName.trim().length === 0) return ["El Apellido es Obligatorio", undefined];
                  if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(LastName.trim())) return ["El apellido contiene caracteres no válidos", undefined];
                  if (!FirtsName || typeof FirtsName !== "string" || FirtsName.trim().length === 0) return ["El nombre (FirtsName) es obligatorio y debe ser un texto válido", undefined];
                  if (!BirthDate) return ["Missing BirthDate", undefined];
                  if (!Notes || typeof Notes !== "string" || Notes.trim().length === 0) {
                           return ["Las notas (Notes) son obligatorias", undefined];
                  }
                  if (Notes.trim().length < 5 || Notes.trim().length > 500) {
                           return ["Las notas (Notes) deben tener entre 5 y 500 caracteres", undefined];
                  }
                  if (!Photos) return ["Missing Photos", undefined];
                  if (!CreatedAt) return ["Missing LastName", undefined];


                  return [undefined, new UpdateEmployeeRequest(id, LastName, FirtsName, BirthDate, Notes, Photos, CreatedAt)];
         }
}