import { db } from "@/lib/db";
import { customers } from "@/lib/schema";
import { count, desc, ilike, or, sql } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const search = searchParams.get("search") || "";

  const offset = (page - 1) * limit;

  // Build where clause for search
  let whereClause = undefined;
  if (search) {
     const searchPattern = `%${search}%`;
     whereClause = or(
        ilike(customers.name, searchPattern),
        ilike(customers.email, searchPattern),
        ilike(customers.phone, searchPattern)
     );
  }

  // Get total count
  const totalCountResult = await db
    .select({ count: count() })
    .from(customers)
    .where(whereClause);
  const totalCount = totalCountResult[0].count;
  const totalPages = Math.ceil(totalCount / limit);

  // Get paginated data
  const data = await db
    .select()
    .from(customers)
    .where(whereClause)
    .limit(limit)
    .offset(offset)
    .orderBy(desc(customers.id));

  return NextResponse.json({
    data,
    pagination: {
      page,
      limit,
      totalCount,
      totalPages,
    },
  });
}
