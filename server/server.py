from typing import Annotated, List
from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
import sqlite3

from app_models import ArticleResponse, PostForm, PostCreate, APIResponse
from slugify import slugify
from helpers import get_db, slugify_title

path = Path(__file__).parent.joinpath("./articles.db")


# use adapters


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
    allow_credentials=True,
)


@app.get("/")
def home():
    return {"status": "ok"}


###########################################
## GET Methods
###########################################


@app.get("/articles", response_model=APIResponse[List[ArticleResponse]])
def get_posts(connection: sqlite3.Connection = Depends(get_db)):
    cursor = connection.cursor()
    cursor.execute("SELECT * FROM article")
    data = cursor.fetchall()
    return APIResponse(data=[dict(d) for d in data])


@app.get("/article/{slug}")
def get_article(slug: str, connection: sqlite3.Connection = Depends(get_db)):
    cursor = connection.cursor()
    stmt = "SELECT * FROM article WHERE slug == ?"
    cursor.execute(stmt, (slug,))
    return cursor.fetchone()


@app.get("/category/{category}", response_model=APIResponse[List[ArticleResponse]])
def get_articles_by_category(
    category: str, connection: sqlite3.Connection = Depends(get_db)
):
    stmt = "SELECT * FROM article WHERE tags == LOWER(?)"
    cursor = connection.cursor()
    cursor.execute(stmt, (category,))
    data = cursor.fetchall()
    return APIResponse(data=[dict(d) for d in data])


###########################################
## POST Methods
###########################################


@app.post("/add", response_model=APIResponse[ArticleResponse])
def create_post(
    connection: sqlite3.Connection = Depends(get_db),
    post: PostCreate = Depends(slugify_title),
):
    cursor = connection.cursor()
    data = post.model_dump()
    cols = ", ".join(data.keys())
    placeholders = ",".join(["?"] * len(data))

    stmt = f"INSERT INTO article ({cols}) VALUES ({placeholders}) RETURNING *"
    cursor.execute(stmt, (*data.values(),))
    data = cursor.fetchone()
    print(f"Article Added! ID: {cursor.lastrowid}")
    connection.commit()

    return APIResponse(data=dict(data))


@app.delete("/delete/{id}")
def delete_post(id: int, connection: sqlite3.Connection = Depends(get_db)):
    cursor = connection.cursor()
    print(id)
    stmt = "DELETE FROM article WHERE id == ?"
    cursor.execute(stmt, (id,))
    connection.commit()
    return {"status": "ok"}


@app.patch("/update/{id}", response_model=APIResponse[ArticleResponse])
def update_post(
    id: int, updated_post: PostForm, connection: sqlite3.Connection = Depends(get_db)
):
    cursor = connection.cursor()
    data = updated_post.model_dump()
    query = ", ".join(f"{col} = ?" for col in data.keys())
    stmt = f"UPDATE article SET {query} WHERE id == ? RETURNING *"
    values = (*data.values(),) + (id,)
    cursor.execute(stmt, values)
    data = cursor.fetchone()
    connection.commit()
    return APIResponse(data=dict(data))
