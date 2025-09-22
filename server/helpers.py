from pathlib import Path
import sqlite3

from fastapi import Depends
from slugify import slugify
from app_models import PostCreate, PostForm

path = Path(__file__).parent.joinpath("./articles.db")


def get_db():
    conn = sqlite3.Connection(path, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.close()
    except:
        conn.rollback()
        raise
    finally:
        conn.close()


def slugify_title(
    post: PostForm, connection: sqlite3.Connection = Depends(get_db)
) -> PostCreate:
    cursor = connection.cursor()
    i = 1
    base = slugify(post.title)
    slug = base
    stmt = "SELECT 1 FROM article WHERE slug == ?"
    cursor.execute(stmt, (base,))
    while cursor.fetchone() is not None:
        slug = base + f"-{i}"
        cursor.execute(stmt, (slug,))
        i += 1
    new_post = PostCreate(**dict(post), slug=slug)
    return new_post
