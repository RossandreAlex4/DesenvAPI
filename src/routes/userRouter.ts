import { Router, Request, Response } from "express";
import { UserController } from "../controller/UserController";

const userController = new UserController();
const userRouter = Router();

userRouter.get("/idade-range",(req: Request, res: Response) => userController.getRange(req, res));
userRouter.get("/get/:id",(req: Request, res: Response) => userController.getById(req, res));
userRouter.put("/put/:id",(req: Request, res: Response) => userController.updateUser(req, res));
userRouter.delete("/cleanup-inactive",(req: Request, res: Response) => userController.cleanupInactive(req, res));

export default userRouter;
