import { Router, Request, Response } from "express";
import { PostController } from "../controller/PostController";

const postController = new PostController();
const postRouter = Router();

postRouter.post("/", (req: Request, res: Response) => postController.create(req, res));
postRouter.patch("/:id", (req: Request, res: Response) => postController.update(req, res));
postRouter.delete("/:id",(req: Request, res: Response) => postController.delete(req, res));

export default postRouter;
