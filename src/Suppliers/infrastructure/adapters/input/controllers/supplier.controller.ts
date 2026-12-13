import { Request,Response } from "express"
import { Handler } from "../../../../../common/errors/handler.error";
import { PaginationDto } from "../../../../../common/dtos/pagination.dto";
import { CreateSupplierUseCase } from "../../../../application/use-cases/create-supplier.use-case";
import { UpdateSupplierUseCase } from "../../../../application/use-cases/update-supplier.use-case";
import { DeleteSupplierUseCase } from "../../../../application/use-cases/delete-supplier.use-case";
import { FinOnesupplierByIdUseCase } from "../../../../application/use-cases/find-one-supplier-by-id.use-case";
import { FindAllSuppliersUseCase } from "../../../../application/use-cases/find-all-supplier.use-case";
import { CreateSupplierRequest } from "../../../../application/dtos/request/create-supplier.request";
import { UpdateSupplierRequest } from "../../../../application/dtos/request/update-supplier.request";

export class SupplierController {

    constructor(
        private readonly createsupplierUseCase: CreateSupplierUseCase,
        private readonly updatesupplierUseCase: UpdateSupplierUseCase,
        private readonly deletesupplierUseCase: DeleteSupplierUseCase,
        private readonly findOnesupplierByIdUseCase: FinOnesupplierByIdUseCase,
        private readonly findAllsupplierUseCase: FindAllSuppliersUseCase
       
    ) { }

    createsupplier = (req: Request, res: Response) => {
        const [error,createsupplierRequest ] = CreateSupplierRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

    
        this.createsupplierUseCase.execute(createsupplierRequest!)
            .then((info) => res.status(201).json(info))
            .catch((err) => Handler.error(err, res));
    }

    updatesupplier = (req: Request, res: Response) => {
        const [error, updatesupplierRequest] = UpdateSupplierRequest.validate(req.body)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

  
        this.updatesupplierUseCase.execute(updatesupplierRequest!)
            .then((info) => res.status(200).json(info))
            .catch((err) => Handler.error(err, res));
    }

    deletesupplier = (req: Request, res: Response) => {

      
        this.deletesupplierUseCase.execute(req.params.id as string)
            .then((info) => res.status(200).json(info))
            .catch((err) => Handler.error(err, res));
    }

    findOnesupplierById = (req: Request, res: Response) => {

        
        this.findOnesupplierByIdUseCase.execute(req.params.id as string)
            .then((info) => res.status(200).json(info))
            .catch((err) => Handler.error(err, res));
    }

    findAllsupplier = (req: Request, res: Response) => {
        const [error, paginationDto] = PaginationDto.validate(req.query)
        if (error) {
            res.status(400).json({ error, status: 400 })
            return;
        }

        
        this.findAllsupplierUseCase.execute(paginationDto!)
            .then((info) => res.status(200).json(info))
            .catch((err) => Handler.error(err, res));
    }
}