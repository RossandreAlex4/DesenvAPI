import { Request, Response } from "express";
import { UserBusiness } from "../business/UserBusiness";
import { posts } from "../bd";

export class UserController {
  private userBusiness = new UserBusiness();

  async getRange(req: Request, res: Response) {
    try {
      const min = Number(req.query.min);
      const max = Number(req.query.max);
      const result = await this.userBusiness.getRange(min, max);
      return res.json(result);
    } catch (err: any) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const result = await this.userBusiness.getById(id);
      return res.json(result);
    } catch (err: any) {
      return res.status(404).json({ success: false, message: err.message });
    }
  }

  async updateUser(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      const result = await this.userBusiness.updateUser(id, req.body);
      return res.json({ success: true, message: "Usuário atualizado com sucesso", data: result });
    } catch (err: any) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }

  async cleanupInactive(req: Request, res: Response) {
    try {
      const confirm = req.query.confirm as string;
      const result = await this.userBusiness.cleanupInactive(posts, confirm);
      return res.json({ success: true, message: "Usuários removidos com sucesso", data: result });
    } catch (err: any) {
      return res.status(400).json({ success: false, message: err.message });
    }
  }
}
