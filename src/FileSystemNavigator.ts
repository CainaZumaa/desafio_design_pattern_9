import { Directory } from "./Directory";
import { File } from "./File";

export class FileSystemNavigator {
  private currentDirectory: Directory;
  private path: Directory[] = [];

  constructor() {
    this.currentDirectory = new Directory("root");
    this.path.push(this.currentDirectory);
  }

  getCurrentPath(): string {
    return this.path.map((dir) => dir.name).join("/");
  }

  createFile(name: string): void {
    const file = new File(name);
    this.currentDirectory.addItem(file);
    console.log(`✅ Arquivo '${name}' criado com sucesso!`);
  }

  createDirectory(name: string): void {
    const directory = new Directory(name);
    this.currentDirectory.addItem(directory);
    console.log(`✅ Pasta '${name}' criada com sucesso!`);
  }

  enterDirectory(name: string): boolean {
    const directory = this.currentDirectory.findChild(name);

    if (!directory) {
      console.log(`❌ Pasta '${name}' não encontrada!`);
      return false;
    }

    if (!(directory instanceof Directory)) {
      console.log(`❌ '${name}' não é uma pasta!`);
      return false;
    }

    this.currentDirectory = directory;
    this.path.push(directory);
    console.log(`📁 Entrou na pasta '${name}'`);
    return true;
  }

  goBack(): boolean {
    if (this.path.length <= 1) {
      console.log(`❌ Já está na pasta raiz!`);
      return false;
    }

    this.path.pop();
    this.currentDirectory = this.path[this.path.length - 1];
    console.log(`⬅️ Voltou para '${this.getCurrentPath()}'`);
    return true;
  }

  listContents(): void {
    console.log(`\n📂 Conteúdo de ${this.getCurrentPath()}:`);
    console.log(this.currentDirectory.list(""));
  }

  getCurrentDirectory(): Directory {
    return this.currentDirectory;
  }
}
