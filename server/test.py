x = {"title": "test", "content": "content", "tags": "tags"}


s = ",".join(f"{col} = ?" for col in x.keys())
print(s)
