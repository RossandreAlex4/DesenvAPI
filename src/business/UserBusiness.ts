import { UserData } from "../data/UserData";

export class UserBusiness {
  private userData = new UserData();

  async getRange(min: number, max: number) {
    if (isNaN(min) || isNaN(max)) throw new Error("Parametros invalidos");
    return await this.userData.getRange(min, max);
  }

  async getById(id: number) {
    const user = await this.userData.getById(id);
    if (!user) throw new Error("Usuário não encontrado");
    return user;
  }

  async updateUser(userId: number, data: any) {
    const { nome, idade, email, role } = data;

    if (!nome || !idade || !email || !role) {
      throw new Error("Todos os campos são obrigatorios");
    }

    const errors: string[] = [];

    if (nome.length < 3) errors.push("Nome deve ter pelo menos 3 caracteres");
    if (!email.includes("@")) errors.push("Email invalido");

    const conflitoEmail = await this.userData.getByEmail(email);
    if (conflitoEmail && conflitoEmail.id !== userId) {
      errors.push("Email ja está em uso");
    }

    if (typeof idade !== "number" || idade < 0) errors.push("Idade invalida");
    if (!["user", "admin"].includes(role)) errors.push("Role deve ser 'user' ou 'admin'");

    if (errors.length > 0) throw new Error(errors.join(", "));

    const updated = await this.userData.update(userId, { nome, idade, email, role });
    if (!updated) throw new Error("Usuário não encontrado");

    return updated;
  }

  async cleanupInactive(posts: any[], confirm: string) {
    if (confirm !== "true") throw new Error("Parâmetro confirm=true é obrigatório");
    return await this.userData.deleteInactive(posts);
  }
}
