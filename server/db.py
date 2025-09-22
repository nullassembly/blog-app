import sqlite3
from pathlib import Path

path = Path(__file__).parent.joinpath("./articles.db")
print(path)

con = sqlite3.connect(path)
cursor = con.cursor()

cursor.execute(
    """
    CREATE TABLE article (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        tags TEXT NOT NULL,
        created TEXT DEFAULT CURRENT_TIMESTAMP,
        slug TEXT NOT NULL UNIQUE
               )
"""
)
con.commit()
