from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from datetime import datetime
import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DB_FILE = BASE_DIR / "memes.json"
STATIC_DIR = BASE_DIR / "static"

app = FastAPI(title="Meme Gallery API", description="Галерея мемів з категоріями, сортуванням і видаленням")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class MemeCreate(BaseModel):
    title: str
    image_url: str
    category: str


def load_memes():
    if not DB_FILE.exists():
        DB_FILE.write_text("[]", encoding="utf-8")
    try:
        return json.loads(DB_FILE.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return []


def save_memes(memes):
    DB_FILE.write_text(json.dumps(memes, ensure_ascii=False, indent=4), encoding="utf-8")


@app.get("/api/memes")
def get_memes(category: str = "all", sort: str = "new"):
    memes = load_memes()

    if category != "all":
        memes = [m for m in memes if m.get("category") == category]

    reverse_sort = sort == "new"
    memes.sort(key=lambda m: m.get("created_at", ""), reverse=reverse_sort)
    return memes


@app.post("/api/memes")
def add_meme(meme: MemeCreate):
    memes = load_memes()
    next_id = max([m.get("id", 0) for m in memes], default=0) + 1

    new_meme = {
        "id": next_id,
        "title": meme.title.strip(),
        "image_url": meme.image_url.strip(),
        "category": meme.category,
        "created_at": datetime.now().isoformat(timespec="seconds")
    }

    memes.append(new_meme)
    save_memes(memes)
    return new_meme


@app.delete("/api/memes/{meme_id}")
def delete_meme(meme_id: int):
    memes = load_memes()
    new_memes = [m for m in memes if m.get("id") != meme_id]

    if len(new_memes) == len(memes):
        raise HTTPException(status_code=404, detail="Мем не знайдено")

    save_memes(new_memes)
    return {"message": "Мем видалено"}


app.mount("/", StaticFiles(directory=STATIC_DIR, html=True), name="static")
