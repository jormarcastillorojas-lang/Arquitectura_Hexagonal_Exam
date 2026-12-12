import { Request,Response } from "express"
import { Handler } from "../../../../../common/errors/handler.error";
import { CreateCustomerUseCase } from "../../../../application/use-cases/create-customer.use-case";
import { UpdateCustomerUseCase } from "../../../../application/use-cases/update-customer.use-case";
import { DeleteCustomerUseCase } from "../../../../application/use-cases/delete-customer.use-case";
import { FinOneCustomerByIdUseCase } from "../../../../application/use-cases/find-one-customer-by-id.use-case";
import { CreateCustomerRequest } from "../../../../application/dtos/request/create-customer.request";
import { UpdateCustomerRequest } from "../../../../application/dtos/request/update-customer.request";
import { FindAllCustomersUseCase } from "../../../../application/use-cases/find-all-customer.use-case";
import { PaginationDto } from "../../../../../common/dtos/pagination.dto";

export class CustomerController {

    constructor(
        private readonly createCustomerUseCase: CreateCustomerUseCase,
        private readonly updateCustomerUseCase: UpdateCustomerUseCase,
        private readonly deleteCustomerUseCase: DeleteCustomerUseCase,
        private readonly findOneCustomerByIdUseCase: FinOneCustomerByIdUseCase,
        private readonly findAllCustomerUseCase: FindAllCustomersUseCase
       
    ) { }

    createCustomer = (req: Request, res: Response) => {
        const [error,createCustomerRequest ] = CreateCustomerRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

    
        this.createCustomerUseCase.execute(createCustomerRequest!)
            .then((info) => res.status(201).json(info))
            .catch((err) => Handler.error(err, res));
    }

    updateCustomer = (req: Request, res: Response) => {
        const [error, updateCustomerRequest] = UpdateCustomerRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

  
        this.updateCustomerUseCase.execute(updateCustomerRequest!)
            .then((info) => res.status(200).json(info))
            .catch((err) => Handler.error(err, res));
    }

    deleteCustomer = (req: Request, res: Response) => {

      
        this.deleteCustomerUseCase.execute(req.params.id as string)
            .then((info) => res.status(200).json(info))
            .catch((err) => Handler.error(err, res));
    }

    findOneCustomerById = (req: Request, res: Response) => {

        
        this.findOneCustomerByIdUseCase.execute(req.params.id as string)
            .then((info) => res.status(200).json(info))
            .catch((err) => Handler.error(err, res));
    }

    findAllCustomer = (req: Request, res: Response) => {
        const [error, paginationDto] = PaginationDto.validate(req.query)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        
        this.findAllCustomerUseCase.execute(paginationDto!)
            .then((info) => res.status(200).json(info))
            .catch((err) => Handler.error(err, res));
    }
}