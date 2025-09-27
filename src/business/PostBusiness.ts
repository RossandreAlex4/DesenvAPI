import { PostData } from "../data/PostData";
import { users, posts, Post } from "../bd";

export class PostBusiness {
  private postData = new PostData();

  async createPost(data: any) {
    const { title, content, authorId } = data;
    const errors: string[] = [];

    if (!title || typeof title !== "string" || title.length < 3) {
      errors.push("Titulo deve ter pelo menos 3 caracteres");
    }
    if (!content || typeof content !== "string" || content.length < 10) {
      errors.push("Conteudo deve ter pelo menos 10 caracteres");
    }
    const authorExists = users.find(u => u.id === authorId);
    if (!authorExists) {
      errors.push("Autor não existe");
    }

    if (errors.length > 0) throw new Error(errors.join(", "));

    const newPost: Post = {
      id: posts.length + 1,
      title,
      content,
      authorId,
      createdAt: new Date(),
      published: false
    };

    return await this.postData.create(newPost);
  }

  async updatePost(postId: number, data: any) {
    const post = await this.postData.getById(postId);
    if (!post) throw new Error("Post não encontrado");

    const { title, content, published, id, authorId, createdAt } = data;
    const errors: string[] = [];

    if (id !== undefined || authorId !== undefined || createdAt !== undefined) {
      throw new Error("Nao é permitido alterar id, authorId ou createdAt");
    }

    if (title !== undefined) {
      if (typeof title !== "string" || title.length < 3) {
        errors.push("Título deve ter pelo menos 3 caracteres");
      } else post.title = title;
    }

    if (content !== undefined) {
      if (typeof content !== "string" || content.length < 10) {
        errors.push("Conteúdo deve ter pelo menos 10 caracteres");
      } else post.content = content;
    }

    if (published !== undefined) {
      if (typeof published !== "boolean") {
        errors.push("Published deve ser true ou false");
      } else post.published = published;
    }

    if (errors.length > 0) throw new Error(errors.join(", "));

    return this.postData.update(post)!;
  }

  async deletePost(postId: number, userId: number) {
    if (isNaN(userId)) throw new Error("User-Id invalido");

    const post = await this.postData.getById(postId);
    if (!post) throw new Error("Post nao encontrado");

    const user = users.find(u => u.id === userId);
    if (!user) throw new Error("Usuário nao encontrado");

    if (post.authorId !== userId && user.role !== "admin") {
      throw new Error("Usuário nao autorizado");
    }

    return this.postData.delete(postId);
  }
}
