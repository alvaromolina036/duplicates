from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from engine import get_directory, find_duplicates

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/duplicates")
def get_duplicates(path: str):
    try:
        files = get_directory(path)
        duplicates = find_duplicates(files)
        duplicate_files = sum(len(group) for group in duplicates)
        wasted_bytes = sum(
            sum(file.size for file in group[1:])
            for group in duplicates
        )

        result = [
            [
                {"name": f.name, "path": f.path, "size": f.size}
                for f in group
            ]
            for group in duplicates
        ]

        return {
            "duplicates": result,
            "summary": {
                "total_files": len(files),
                "duplicate_groups": len(duplicates),
                "duplicate_files": duplicate_files,
                "wasted_bytes": wasted_bytes,
            }
        }

    except Exception as e:
        return {"error": str(e)}
