import { NextRequest, NextResponse } from "next/server"

export const runtime = "nodejs"

type VoiceGender = "female" | "male"

const MAX_CHARS = 4096

/** 기본: Microsoft Edge 온라인 TTS (API 키 없음). 끄려면 TTS_DISABLE_EDGE=1 */
function edgeTtsEnabled(): boolean {
  return process.env.TTS_DISABLE_EDGE !== "1"
}

function httpTtsConfigured(): boolean {
  return Boolean(
    process.env.OPENAI_API_KEY?.trim() || process.env.TTS_HTTP_URL?.trim() || edgeTtsEnabled(),
  )
}

/** 클라이언트: HTTP TTS 사용 가능 여부 (키 없어도 Edge 기본 합성이 있으면 true) */
export async function GET() {
  return NextResponse.json({ available: httpTtsConfigured() })
}

function parseBody(body: unknown): { text: string; voice: VoiceGender } | null {
  if (!body || typeof body !== "object") return null
  const o = body as Record<string, unknown>
  const text = typeof o.text === "string" ? o.text.trim() : ""
  const v = o.voice === "male" ? "male" : "female"
  if (!text) return null
  return { text: text.slice(0, MAX_CHARS), voice: v }
}

async function openAiSpeech(text: string, gender: VoiceGender): Promise<ArrayBuffer | null> {
  const key = process.env.OPENAI_API_KEY?.trim()
  if (!key) return null

  const femaleVoice = process.env.TTS_VOICE_FEMALE?.trim() || "nova"
  const maleVoice = process.env.TTS_VOICE_MALE?.trim() || "onyx"
  const voice = gender === "female" ? femaleVoice : maleVoice
  const model = process.env.TTS_OPENAI_MODEL?.trim() || "tts-1"

  const res = await fetch("https://api.openai.com/v1/audio/speech", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      input: text,
      voice,
      response_format: "mp3",
    }),
  })

  if (!res.ok) {
    const err = await res.text().catch(() => res.statusText)
    console.error("[api/tts] OpenAI error:", res.status, err)
    return null
  }

  return res.arrayBuffer()
}

/** 자체 TTS 서버: POST JSON { text, voice }, 응답 바이너리 오디오 (mp3/wav 등) */
async function customHttpSpeech(text: string, gender: VoiceGender): Promise<{ buffer: ArrayBuffer; contentType: string } | null> {
  const url = process.env.TTS_HTTP_URL?.trim()
  if (!url) return null

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }
  const bearer = process.env.TTS_HTTP_BEARER?.trim()
  if (bearer) headers.Authorization = `Bearer ${bearer}`

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ text, voice: gender }),
  })

  if (!res.ok) {
    const err = await res.text().catch(() => res.statusText)
    console.error("[api/tts] custom HTTP error:", res.status, err)
    return null
  }

  const buffer = await res.arrayBuffer()
  const contentType = res.headers.get("content-type")?.split(";")[0]?.trim() || "audio/mpeg"
  return { buffer, contentType }
}

/** Microsoft Edge TTS — 한국어 여성 SunHi / 남성 InJoon (Neural) */
async function edgeTtsSpeech(text: string, gender: VoiceGender): Promise<Buffer | null> {
  const femaleVoice = process.env.TTS_EDGE_VOICE_FEMALE?.trim() || "ko-KR-SunHiNeural"
  const maleVoice = process.env.TTS_EDGE_VOICE_MALE?.trim() || "ko-KR-InJoonNeural"
  const voice = gender === "female" ? femaleVoice : maleVoice

  try {
    const { Communicate } = await import("edge-tts-universal")
    const communicate = new Communicate(text, { voice })
    const chunks: Buffer[] = []
    for await (const chunk of communicate.stream()) {
      if (chunk.type === "audio" && chunk.data) {
        chunks.push(chunk.data)
      }
    }
    if (chunks.length === 0) return null
    return Buffer.concat(chunks)
  } catch (e) {
    console.error("[api/tts] Edge TTS error:", e)
    return null
  }
}

export async function POST(req: NextRequest) {
  let parsed: { text: string; voice: VoiceGender } | null = null
  try {
    const body = await req.json()
    parsed = parseBody(body)
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  if (!parsed) {
    return NextResponse.json({ error: "Missing or empty text" }, { status: 400 })
  }

  const { text, voice } = parsed

  const custom = await customHttpSpeech(text, voice)
  if (custom) {
    return new NextResponse(custom.buffer, {
      status: 200,
      headers: {
        "Content-Type": custom.contentType,
        "Cache-Control": "no-store",
      },
    })
  }

  const openAi = await openAiSpeech(text, voice)
  if (openAi) {
    return new NextResponse(openAi, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-store",
      },
    })
  }

  if (edgeTtsEnabled()) {
    const edgeBuf = await edgeTtsSpeech(text, voice)
    if (edgeBuf) {
      return new NextResponse(new Uint8Array(edgeBuf), {
        status: 200,
        headers: {
          "Content-Type": "audio/mpeg",
          "Cache-Control": "no-store",
        },
      })
    }
  }

  return NextResponse.json(
    {
      error: "TTS unavailable",
      hint: edgeTtsEnabled()
        ? "All TTS backends failed (custom/OpenAI/Edge). Check network or service status."
        : "Set OPENAI_API_KEY or TTS_HTTP_URL, or remove TTS_DISABLE_EDGE to use default Edge TTS.",
    },
    { status: 503 },
  )
}
