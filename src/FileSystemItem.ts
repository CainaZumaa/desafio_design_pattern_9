export abstract class FileSystemItem {
  constructor(public name: string) {}

  abstract list(indent: string): string;
  abstract find(name: string): FileSystemItem | null;
}
