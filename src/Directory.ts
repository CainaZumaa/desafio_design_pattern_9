import { FileSystemItem } from "./FileSystemItem";
import { File } from "./File";

export class Directory extends FileSystemItem {
  private children: FileSystemItem[] = [];

  list(indent: string): string {
    let result = `${indent}📁 ${this.name}\n`;
    for (const child of this.children) {
      result += child.list(indent + "  ");
      if (child instanceof Directory) {
        result += "\n";
      }
    }
    return result;
  }

  find(name: string): FileSystemItem | null {
    if (this.name === name) {
      return this;
    }

    for (const child of this.children) {
      const found = child.find(name);
      if (found) {
        return found;
      }
    }

    return null;
  }

  addItem(item: FileSystemItem): void {
    this.children.push(item);
  }

  getChildren(): FileSystemItem[] {
    return [...this.children];
  }

  findChild(name: string): FileSystemItem | null {
    return this.children.find((child) => child.name === name) || null;
  }
}
