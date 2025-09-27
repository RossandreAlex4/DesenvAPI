import { users } from "../bd";

export class UserData {
  async getById(id: number) {
    return users.find(u => u.id === id);
  }

  async getByEmail(email: string) {
    return users.find(u => u.email === email);
  }

  async getRange(min: number, max: number) {
    return users.filter(u => u.idade >= min && u.idade <= max);
  }

  async update(userId: number, data: any) {
    const index = users.findIndex(u => u.id === userId);
    if (index === -1) return null;
    users[index] = { id: userId, ...data };
    return users[index];
  }

  async deleteInactive(posts: any[]) {
    const removeUsers = users.filter(u => {
      const isAdmin = u.role === "admin";
      const temPosts = posts.some(p => p.authorId === u.id);
      return !isAdmin && !temPosts;
    });

    const removedIds = removeUsers.map(u => u.id);
    for (let id of removedIds) {
      const index = users.findIndex(u => u.id === id);
      if (index !== -1) users.splice(index, 1);
    }

    return removeUsers;
  }
}
