# JSONL object filter

Node 22 program: `node main.ts <file.jsonl>` writes only lines that parse as a single top-level JSON object, original bytes unchanged followed by \n. Everything else is dropped. Exit code 0. Standard library only.
