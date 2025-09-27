import { Request, Response } from "express";
import { PostBusiness } from "../business/PostBusiness";

export class PostController {
  private postBusiness = new PostBusiness();

  async create(req: Request, res: Response) {
    try {
      const result = await this.postBusiness.createPost(req.body);
      return res.status(201).json({ success: true, message: "Post criado com sucesso", data: result });
    } catch (err: any) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const result = await this.postBusiness.updatePost(id, req.body);
      return res.json({ success: true, message: "Post atualizado com sucesso", data: result });
    } catch (err: any) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const userId = Number(req.headers["user-id"]);
      await this.postBusiness.deletePost(id, userId);
      return res.json({ success: true, message: "Post removido com sucesso" });
    } catch (err: any) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }
}
