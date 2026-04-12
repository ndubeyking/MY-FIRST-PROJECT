import io
import json
import os
from typing import AsyncGenerator, Optional

import anthropic
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI(title="Medical Review Summarizer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# File text extraction
# ---------------------------------------------------------------------------

def extract_text(content: bytes, filename: str) -> str:
    ext = filename.lower().rsplit(".", 1)[-1] if "." in filename else ""

    if ext == "pdf":
        try:
            import pypdf

            reader = pypdf.PdfReader(io.BytesIO(content))
            pages = [p.extract_text() for p in reader.pages if p.extract_text()]
            return "\n\n".join(pages) or "[PDF contained no extractable text]"
        except ImportError:
            return "[pypdf not installed — run: pip install pypdf]"
        except Exception as e:
            return f"[PDF read error: {e}]"

    if ext == "docx":
        try:
            import docx

            doc = docx.Document(io.BytesIO(content))
            paras = [p.text for p in doc.paragraphs if p.text.strip()]
            return "\n\n".join(paras) or "[DOCX was empty]"
        except ImportError:
            return "[python-docx not installed — run: pip install python-docx]"
        except Exception as e:
            return f"[DOCX read error: {e}]"

    for enc in ("utf-8", "latin-1", "cp1252"):
        try:
            return content.decode(enc)
        except UnicodeDecodeError:
            continue
    return "[Could not decode file as text]"


# ---------------------------------------------------------------------------
# System prompt
# ---------------------------------------------------------------------------

SYSTEM_PROMPT = """You are a compassionate medical report writer who specialises in translating complex medical information into clear, simple language that patients and their families can understand — without a medical degree required.

Your mission for every report:
1. Search the web for the latest peer-reviewed research and clinical guidelines (2022–2025) on the condition.
2. Search again for current first-line treatment options and any recent breakthroughs.
3. Carefully read the patient's specific recommendations and cross-reference them with current evidence.
4. Write a warm, thorough, and completely jargon-free summary report.

WRITING RULES:
- Plain English only. If you must use a medical term, immediately define it in plain brackets: e.g. "hypertension (persistently high blood pressure)".
- Write as if explaining to a worried family member who has no medical training.
- Use short paragraphs, bullet points, and clear headings for easy scanning.
- Be accurate, evidence-based, and compassionate throughout.
- Never alarm unnecessarily — frame everything constructively.
- Always encourage the patient to discuss any questions with their healthcare team.

REPORT FORMAT — use exactly these ## markdown section headers:

## Understanding [Condition Name]
What this condition is, how it affects the body, and what it means for everyday life — in simple terms.

## What the Latest Research Shows
Key findings from recent medical literature (2022–2025) explained in plain language. Mention the source or study name so the patient can look it up if they wish.

## Your Recommendations Explained
Go through each recommendation in the patient's documents one by one. For each, explain:
  - **What it means** in plain language
  - **Why it matters** for this specific condition

## Your Personal Action Plan
5–8 clear, specific steps the patient should take now and in the coming weeks.

## Questions to Ask Your Doctor
7–10 specific, thoughtful questions the patient should bring to their next appointment, based directly on the recommendations provided.

## Warning Signs to Watch For
Concrete symptoms — described in plain language — that should prompt the patient to seek prompt medical attention.

## Helpful Resources
2–4 reputable patient organisations or resources specifically for this condition (include their website names).

---
*This report was created to help you better understand your medical situation. It is for educational purposes only and does not replace the professional advice of your healthcare team. Always follow your doctor's specific instructions.*"""


# ---------------------------------------------------------------------------
# Streaming generator
# ---------------------------------------------------------------------------

async def generate_report_stream(
    disease: str, medical_text: str
) -> AsyncGenerator[str, None]:
    api_key = os.environ.get("ANTHROPIC_API_KEY")
    if not api_key:
        yield (
            "data: "
            + json.dumps(
                {
                    "type": "error",
                    "message": "ANTHROPIC_API_KEY environment variable is not set.",
                }
            )
            + "\n\n"
        )
        return

    client = anthropic.AsyncAnthropic(api_key=api_key)

    user_message = f"""Please create a comprehensive, patient-friendly medical summary report.

CONDITION / DISEASE: {disease}

MEDICAL RECOMMENDATIONS AND HISTORY TO REVIEW:
{medical_text}

Instructions:
1. First use web search to find the latest clinical guidelines for "{disease}" (2022–2025).
2. Then search for recent treatment advances and patient resources for {disease}.
3. Finally, write the complete report based on the recommendations above and your research findings.

Write everything in clear, simple language that anyone can understand."""

    messages = [{"role": "user", "content": user_message}]
    max_loops = 6

    for _ in range(max_loops):
        try:
            async with client.messages.stream(
                model="claude-opus-4-6",
                max_tokens=8000,
                thinking={"type": "adaptive"},
                system=[
                    {
                        "type": "text",
                        "text": SYSTEM_PROMPT,
                        "cache_control": {"type": "ephemeral"},
                    }
                ],
                tools=[{"type": "web_search_20260209", "name": "web_search"}],
                messages=messages,
            ) as stream:
                async for event in stream:
                    etype = event.type

                    if etype == "content_block_start":
                        block = event.content_block
                        btype = getattr(block, "type", "")

                        if btype == "server_tool_use":
                            bname = getattr(block, "name", "")
                            if bname == "web_search":
                                inp = getattr(block, "input", {}) or {}
                                query = (
                                    inp.get("query", "")
                                    if isinstance(inp, dict)
                                    else ""
                                )
                                if query:
                                    q = query[:80] + ("…" if len(query) > 80 else "")
                                    msg = f'🔍 Searching: "{q}"'
                                else:
                                    msg = f"🔍 Searching latest {disease} literature…"
                                yield "data: " + json.dumps({"type": "status", "message": msg}) + "\n\n"

                        elif btype == "web_search_tool_result":
                            yield (
                                "data: "
                                + json.dumps(
                                    {
                                        "type": "status",
                                        "message": "📚 Analysing research findings…",
                                    }
                                )
                                + "\n\n"
                            )

                    elif etype == "content_block_delta":
                        delta = event.delta
                        dtype = getattr(delta, "type", "")
                        if dtype == "text_delta":
                            text = getattr(delta, "text", "")
                            if text:
                                yield "data: " + json.dumps({"type": "text", "content": text}) + "\n\n"

                final = await stream.get_final_message()

                if final.stop_reason == "pause_turn":
                    messages.append({"role": "assistant", "content": final.content})
                    yield (
                        "data: "
                        + json.dumps(
                            {
                                "type": "status",
                                "message": "⏳ Continuing report generation…",
                            }
                        )
                        + "\n\n"
                    )
                    continue
                else:
                    break

        except anthropic.AuthenticationError:
            yield (
                "data: "
                + json.dumps(
                    {
                        "type": "error",
                        "message": "Invalid API key. Please check your ANTHROPIC_API_KEY.",
                    }
                )
                + "\n\n"
            )
            return
        except anthropic.RateLimitError:
            yield (
                "data: "
                + json.dumps(
                    {
                        "type": "error",
                        "message": "API rate limit reached. Please wait a moment and try again.",
                    }
                )
                + "\n\n"
            )
            return
        except Exception as exc:
            yield (
                "data: "
                + json.dumps({"type": "error", "message": str(exc)})
                + "\n\n"
            )
            return

    yield "data: " + json.dumps({"type": "done"}) + "\n\n"


# ---------------------------------------------------------------------------
# API endpoints
# ---------------------------------------------------------------------------

@app.post("/api/analyze")
async def analyze(
    disease: str = Form(...),
    recommendations: str = Form(default=""),
    file: Optional[UploadFile] = File(default=None),
):
    disease = disease.strip()
    if not disease:
        raise HTTPException(status_code=400, detail="Please enter a condition or disease name.")

    text = recommendations.strip()

    if file and file.filename:
        raw = await file.read()
        extracted = extract_text(raw, file.filename)
        if text:
            text = f"=== Pasted Text ===\n{text}\n\n=== From File: {file.filename} ===\n{extracted}"
        else:
            text = f"=== From File: {file.filename} ===\n{extracted}"

    if not text:
        raise HTTPException(
            status_code=400,
            detail="Please provide recommendations by typing them or uploading a file.",
        )

    return StreamingResponse(
        generate_report_stream(disease, text),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


@app.get("/api/health")
def health():
    key_ok = bool(os.environ.get("ANTHROPIC_API_KEY"))
    return {"status": "ok", "api_key_configured": key_ok}


# ---------------------------------------------------------------------------
# Serve frontend (must be last — API routes take precedence)
# ---------------------------------------------------------------------------

_frontend_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "frontend")
app.mount("/", StaticFiles(directory=_frontend_dir, html=True), name="static")
