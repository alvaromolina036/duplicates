import os
import hashlib
from FileDescription import FileDescription
from typing import List, Dict


def get_directory(path: str) -> List[FileDescription]:
    files = []

    for root, _, filenames in os.walk(path):
        for name in filenames:
            full_path = os.path.join(root, name)
            try:
                size = os.path.getsize(full_path)
                files.append(FileDescription(
                    path=full_path,
                    name=name,
                    size=size
                ))
            except Exception as e:
                print(f"Error leyendo {full_path}: {e}")

    return files


def calculate_hash(path: str) -> str:
    sha256 = hashlib.sha256()
    try:
        with open(path, "rb") as f:
            for chunk in iter(lambda: f.read(4096), b""):
                sha256.update(chunk)
        return sha256.hexdigest()
    except Exception as e:
        print(f"Error calculando hash de {path}: {e}")
        return ""


def find_duplicates(files: List[FileDescription]) -> List[List[FileDescription]]:
    size_map: Dict[int, List[FileDescription]] = {}

    for file in files:
        size_map.setdefault(file.size, []).append(file)

    hash_map: Dict[str, List[FileDescription]] = {}

    for same_size_files in size_map.values():
        if len(same_size_files) < 2:
            continue

        for file in same_size_files:
            file.hash = calculate_hash(file.path)
            if file.hash:
                hash_map.setdefault(file.hash, []).append(file)

    duplicates = []
    for file_list in hash_map.values():
        if len(file_list) > 1: 
            duplicates.append(file_list) 

    return duplicates
