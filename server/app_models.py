from pydantic import BaseModel
from typing import TypeVar, Generic

T = TypeVar("T")


class PostForm(BaseModel):
    title: str
    content: str
    tags: str


class PostCreate(PostForm):
    slug: str


class APIResponse(BaseModel, Generic[T]):
    status: bool = True
    data: T


class ArticleResponse(PostCreate):
    id: int
    created: str
