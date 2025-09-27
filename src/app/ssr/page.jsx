import PostForm from "@/components/feature/PostForm/index.jsx";
import { fetchPost } from "../../lib/api";

export default async function SSR() {
  const post = await fetchPost();

  return (
    <div>
      <h1>Server-Side Rendering</h1>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <PostForm />
    </div>
  );
}
