import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { postSchema } from "@/lib/validators";
import { requireApiAuth, handleApiError } from "@/lib/api-helpers";
import { getAllPostsAdmin, getPublishedPosts, createPost } from "@/services/post.service";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getAdminSession();
    const posts = session ? await getAllPostsAdmin() : await getPublishedPosts();
    return NextResponse.json({ data: posts });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireApiAuth();
  if (unauthorized) return unauthorized;

  try {
    const body = await request.json();
    const parsed = postSchema.parse(body);
    const created = await createPost(parsed);

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${created.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
