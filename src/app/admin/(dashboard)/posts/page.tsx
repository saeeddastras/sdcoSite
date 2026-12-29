import { getAllPostsAdmin } from "@/services/post.service";
import { PostsManager } from "@/components/admin/PostsManager";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const posts = await getAllPostsAdmin();
  return <PostsManager initialPosts={posts} />;
}
