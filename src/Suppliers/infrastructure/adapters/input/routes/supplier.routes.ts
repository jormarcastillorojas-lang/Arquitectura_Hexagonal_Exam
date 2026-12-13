import { Router } from "express";
import { SupplierController } from "../controllers/supplier.controller";




export class SupplierRoute{
         constructor(
                  private readonly supplierController:SupplierController
         ){}

         get router() {
                 const router = Router();
         
                 router.post("/", this.supplierController.createsupplier);
                 router.put("/:id", this.supplierController.updatesupplier);
                 router.delete("/:id", this.supplierController.deletesupplier);
                 router.get("/:id", this.supplierController.findOnesupplierById);
                 router.get("/", this.supplierController.findAllsupplier);
                 
         
                 return router;
             }
}