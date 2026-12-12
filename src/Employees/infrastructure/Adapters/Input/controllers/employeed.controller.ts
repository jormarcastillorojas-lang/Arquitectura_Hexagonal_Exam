import { CreateEmployeeUseCase } from "../../../../application/Use-Cases/create-employee.use-case";
import { DeleteEmployeeUseCase } from "../../../../application/Use-Cases/delete-employee.uses-case";
import { UpdateEmployeeUseCase } from "../../../../application/Use-Cases/update-employee.use-case";
import { CreateEmployeeRequest } from "../../../../application/Dtos/Request/create.employee.request";
import { UpdateEmployeeRequest } from "../../../../application/Dtos/Request/update.employee.request";
import { Request,Response } from "express"
import { Handler } from "../../../../../common/errors/handler.error";

export class EmployeedController {

    constructor(
        private readonly createEmployeeUseCase: CreateEmployeeUseCase,
        private readonly updateEmployeeUseCase: UpdateEmployeeUseCase,
        private readonly deleteEmployeeUseCase: DeleteEmployeeUseCase,
       
    ) { }

    create = (req: Request, res: Response) => {
        const [error,createEmployeeRequest ] = CreateEmployeeRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.createEmployeeUseCase.execute(createEmployeeRequest!)
            .then((info) => res.status(201).json(info))
            .catch((err) => Handler.error(err, res));
    }

    update = (req: Request, res: Response) => {
        const [error, updateEmployeeRequest] = UpdateEmployeeRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        //* Use Case
        this.updateEmployeeUseCase.execute(updateEmployeeRequest!)
            .then((info) => res.status(200).json(info))
            .catch((err) => Handler.error(err, res));
    }

    delete = (req: Request, res: Response) => {

        //* Use Case
        this.deleteEmployeeUseCase.execute(req.params.id as string)
            .then((info) => res.status(200).json(info))
            .catch((err) => Handler.error(err, res));
    }
}