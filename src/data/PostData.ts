import { posts, Post } from "../bd";

export class PostData {
  async create(newPost: Post) {
    posts.push(newPost);
    return newPost;
  }

  async getById(id: number) {
    return posts.find(p => p.id === id);
  }

  async update(post: Post) {
    const index = posts.findIndex(p => p.id === post.id);
    if (index === -1) return null;
    posts[index] = post;
    return posts[index];
  }

  async delete(postId: number) {
    const index = posts.findIndex(p => p.id === postId);
    if (index === -1) return null;
    return posts.splice(index, 1)[0];
  }

  async getAll() {
    return posts;
  }
}
