from dataclasses import dataclass

@dataclass
class FileDescription:
    path: str
    name: str
    size: int
    hash: str | None = None