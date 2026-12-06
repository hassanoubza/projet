import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Called by WordPress when a post is published, updated or deleted, so the
// website shows the change straight away instead of after the 1-hour cache.
//
// Request: POST /api/revalidate
// Header:  x-revalidate-secret: <REVALIDATE_SECRET>
// Body:    { "slug": "post-slug" }   (optional)

interface RevalidateRequestBody {
  slug?: unknown;
}

const SLUG_PATTERN = /^[a-z0-9-]{1,200}$/;

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;

  if (!secret) {
    return NextResponse.json(
      { revalidated: false, message: "REVALIDATE_SECRET is not configured." },
      { status: 500 },
    );
  }

  if (request.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json(
      { revalidated: false, message: "Invalid secret." },
      { status: 401 },
    );
  }

  let slug = "";

  try {
    const body = (await request.json()) as RevalidateRequestBody;
    if (typeof body.slug === "string") {
      slug = body.slug.trim().toLowerCase();
    }
  } catch {
    // No body: refresh the blog lists only.
  }

  if (slug && !SLUG_PATTERN.test(slug)) {
    return NextResponse.json(
      { revalidated: false, message: "Invalid slug." },
      { status: 400 },
    );
  }

  // Expire the cached WordPress data immediately (webhook, not a Server Action).
  revalidateTag("wordpress-blog-posts", { expire: 0 });

  // Refresh the pages that list posts.
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/blog/page/[page]", "page");
  revalidatePath("/sitemap.xml");

  if (slug) {
    revalidateTag(`wordpress-blog-post-${slug}`, { expire: 0 });
    // Also clears a cached "not found" page for a post that was just published.
    revalidatePath(`/blog/${slug}`);
  }

  return NextResponse.json({ revalidated: true, slug: slug || null, now: Date.now() });
}
