import { NextRequest } from "next/server";
import { agentRespond, type ChatMessage } from "@/lib/agent";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];
    const reply = await agentRespond(messages);
    return new Response(JSON.stringify({ role: "assistant", content: reply }), {
      headers: { "content-type": "application/json" },
      status: 200,
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: "Invalid request" }), { status: 400 });
  }
}
