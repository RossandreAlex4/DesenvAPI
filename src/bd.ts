export let users = [
  { id: 1, nome: "Rossandre", idade: 19, email: "rossandrefilho4@gmail.com", role: "admin" },
  { id: 2, nome: "Júlia", idade: 19, email: "jujuoliveir@gmail.com", role: "admin" }
];

export interface Post {
  id: number;
  title: string;
  content: string;
  authorId: number;
  createdAt: Date;
  published: boolean;
}

export let posts: Post[] = [];
