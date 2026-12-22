import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import ProductModel from "@/models/Product";

/** Serves a product's stored (base64) image as real binary, cached hard by the CDN/browser. */
export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ sku: string; idx: string }> }
) {
  const { sku, idx } = await context.params;
  const i = parseInt(idx, 10);
  if (!Number.isFinite(i) || i < 0) return new NextResponse("Not found", { status: 404 });

  try {
    await connectDB();
    const decoded = decodeURIComponent(sku);
    const doc = await ProductModel.findOne(
      { $or: [{ sku: decoded }, { sku: decoded.toUpperCase() }, { slug: decoded.toLowerCase() }] },
      { images: 1 }
    ).lean();
    const src = doc?.images?.[i] as string | undefined;
    if (!src) return new NextResponse("Not found", { status: 404 });

    const m = /^data:([^;,]+)(;base64)?,([\s\S]*)$/.exec(src);
    if (!m) return NextResponse.redirect(src); // already a normal URL
    const body = m[2] ? Buffer.from(m[3], "base64") : Buffer.from(decodeURIComponent(m[3]));

    return new NextResponse(body, {
      headers: {
        "Content-Type": m[1],
        "Content-Length": String(body.length),
        // URL carries ?v=<fingerprint>, so a changed image gets a new URL
        "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("[GET /api/product-image]", err);
    return new NextResponse("Error", { status: 500 });
  }
}
