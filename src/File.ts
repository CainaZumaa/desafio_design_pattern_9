import { FileSystemItem } from "./FileSystemItem";

export class File extends FileSystemItem {
  list(indent: string): string {
    return `${indent}📄 ${this.name}`;
  }

  find(name: string): FileSystemItem | null {
    return this.name === name ? this : null;
  }
}
