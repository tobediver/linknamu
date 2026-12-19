import clientPromise from "@/lib/mongodb";
import { links } from "@/lib/links";

type ClickDoc = { _id: string; count: number };

async function getCollection() {
  const client = await clientPromise;
  return client.db().collection<ClickDoc>("clicks");
}

// 모든 링크의 클릭 수를 한 번에 반환: { github: 42, ... }
export async function GET() {
  try {
    const docs = await (await getCollection()).find().toArray();
    const counts: Record<string, number> = {};
    for (const link of links) counts[link.id] = 0;
    for (const doc of docs) {
      if (doc._id in counts) counts[doc._id] = doc.count;
    }
    return Response.json(counts);
  } catch (error) {
    console.error("클릭 수 조회 실패", error);
    return Response.json({ error: "조회 실패" }, { status: 500 });
  }
}

// 해당 링크의 클릭 수를 1 증가: body { id }
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const id = body?.id;
  if (typeof id !== "string" || !links.some((link) => link.id === id)) {
    return Response.json({ error: "알 수 없는 링크" }, { status: 400 });
  }
  try {
    const result = await (
      await getCollection()
    ).findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: result?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 증가 실패", error);
    return Response.json({ error: "저장 실패" }, { status: 500 });
  }
}
