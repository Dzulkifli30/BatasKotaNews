import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const providedSecret = request.headers.get("x-sanity-revalidate-secret");

  if (!secret) return NextResponse.json({ message: "SANITY_REVALIDATE_SECRET belum dikonfigurasi." }, { status: 500 });
  if (providedSecret !== secret) return NextResponse.json({ message: "Tidak diizinkan." }, { status: 401 });

  revalidateTag("post", "max");
  revalidateTag("category", "max");
  revalidateTag("author", "max");
  revalidateTag("settings", "max");
  revalidatePath("/");
  revalidatePath("/categories");
  revalidatePath("/categories/[slug]", "page");
  revalidatePath("/artikel/[slug]", "page");
  revalidatePath("/about");
  revalidatePath("/contact");

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
