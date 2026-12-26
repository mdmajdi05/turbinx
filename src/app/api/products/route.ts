import { NextRequest, NextResponse } from "next/server";
import { queryCatalogProducts } from "@/lib/products";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const categorySlug = searchParams.get("category") ?? "all";
  const subcategory = searchParams.get("subcategory") ?? "all";
  const oem = searchParams.get("oem") ?? "all";
  const condition = searchParams.get("condition") ?? "all";
  const q = searchParams.get("q") ?? "";
  const rawSort = searchParams.get("sort") ?? "default";
  const sort =
    rawSort === "partNumber" || rawSort === "title" || rawSort === "oem"
      ? rawSort
      : "default";

  const parsedPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const parsedPageSize = Number.parseInt(
    searchParams.get("pageSize") ?? "24",
    10,
  );

  const result = queryCatalogProducts({
    categorySlug,
    subcategory,
    oem,
    condition,
    q,
    sort,
    page: Number.isNaN(parsedPage) ? 1 : parsedPage,
    pageSize: Number.isNaN(parsedPageSize) ? 24 : parsedPageSize,
  });

  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}
