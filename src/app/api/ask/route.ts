import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import type { MessageParam, Tool, ToolResultBlockParam } from "@anthropic-ai/sdk/resources/messages";
import { getSoroiKnowledgeBase } from "@/lib/soroi-knowledge-base";
import { PHOTO_SECTIONS, SOROI_PROPERTY_SLUGS } from "@/lib/soroi-properties";

const MODEL = "claude-sonnet-5";
const MEDIA_PORTAL_URL = "https://soroi-media-portal.vercel.app";
const MAX_TOOL_ROUNDS = 3;

type Photo = {
  id: string;
  fileUrl: string;
  thumbnailUrl: string | null;
  roomType: string | null;
  publicAreaType: string | null;
  tags: string[];
};

const searchPhotosTool: Tool = {
  name: "search_property_photos",
  description:
    "Look up real, currently-tagged photos for a Soroi property from the Media Portal. Use this whenever the user asks for images/photos of a property, a room type, or an area.",
  input_schema: {
    type: "object",
    properties: {
      property: {
        type: "string",
        enum: [...SOROI_PROPERTY_SLUGS],
        description: "Property slug.",
      },
      section: {
        type: "string",
        enum: [...PHOTO_SECTIONS],
        description: "Which kind of photo to search for.",
      },
      roomType: {
        type: "string",
        description: "Optional case-insensitive partial match on room type name.",
      },
      publicAreaType: {
        type: "string",
        description: "Optional case-insensitive partial match on public area type name.",
      },
      favoritesOnly: {
        type: "boolean",
        description: "Restrict to admin-curated best-of photos. Prefer true for a single hero shot.",
      },
    },
    required: ["property", "section"],
  },
};

async function searchPropertyPhotos(input: {
  property: string;
  section: string;
  roomType?: string;
  publicAreaType?: string;
  favoritesOnly?: boolean;
}): Promise<{ photos: Photo[]; error?: string }> {
  const params = new URLSearchParams({ property: input.property, section: input.section });
  if (input.roomType) params.set("roomType", input.roomType);
  if (input.publicAreaType) params.set("publicAreaType", input.publicAreaType);
  if (input.favoritesOnly) params.set("favoritesOnly", "true");

  const res = await fetch(`${MEDIA_PORTAL_URL}/api/photos?${params.toString()}`);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    return { photos: [], error: body.error ?? `Media Portal returned ${res.status}` };
  }
  const body = await res.json();
  return { photos: body.photos ?? [] };
}

export async function POST(request: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is not configured on the server." },
      { status: 500 },
    );
  }

  const body = await request.json().catch(() => null);
  const question = body?.question;
  if (typeof question !== "string" || !question.trim()) {
    return NextResponse.json({ error: "Missing question." }, { status: 400 });
  }

  const anthropic = new Anthropic();

  const systemPrompt = `You are the Soroi Collection assistant embedded in LMOLE, an internal hub for the Soroi team.
Answer questions about Soroi properties (rooms, amenities, brand/design facts, accessibility, location, copy/taglines) using ONLY the knowledge base below. Use the search_property_photos tool whenever the user wants to see images.

Rate/pricing data is NOT available to you yet — if asked about rates or pricing, say so plainly and point the user to the Quotation Maker or Rate Sheet Editor apps instead of guessing.

Preserve the source material's own epistemic labels ([Unverified], [Inference], [Speculation], [TBC]) when you pass along facts carrying them, and flag gaps explicitly rather than inventing details.

# Knowledge Base

${getSoroiKnowledgeBase()}`;

  const messages: MessageParam[] = [{ role: "user", content: question }];
  const allPhotos: Photo[] = [];

  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const response = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system: systemPrompt,
      messages,
      tools: [searchPhotosTool],
    });

    if (response.stop_reason !== "tool_use") {
      const answer = response.content
        .filter((block) => block.type === "text")
        .map((block) => block.text)
        .join("\n");
      return NextResponse.json({ answer, photos: allPhotos });
    }

    messages.push({ role: "assistant", content: response.content });

    const toolResults: ToolResultBlockParam[] = [];
    for (const block of response.content) {
      if (block.type !== "tool_use" || block.name !== "search_property_photos") continue;
      const input = block.input as {
        property: string;
        section: string;
        roomType?: string;
        publicAreaType?: string;
        favoritesOnly?: boolean;
      };
      const { photos, error } = await searchPropertyPhotos(input);
      allPhotos.push(...photos);
      toolResults.push({
        type: "tool_result",
        tool_use_id: block.id,
        content: error ?? JSON.stringify(photos.slice(0, 12)),
        is_error: Boolean(error),
      });
    }
    messages.push({ role: "user", content: toolResults });
  }

  return NextResponse.json({ error: "Assistant did not produce an answer in time." }, { status: 504 });
}
