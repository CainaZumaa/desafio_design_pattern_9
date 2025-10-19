import { FileSystemNavigator } from "./FileSystemNavigator";
import * as readline from "readline";

export class CommandProcessor {
  private navigator: FileSystemNavigator;
  private rl: readline.Interface;

  constructor() {
    this.navigator = new FileSystemNavigator();
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  start(): void {
    console.log("🚀 Sistema de Arquivos Simples");
    console.log('Digite "ajuda" para ver os comandos disponíveis\n');

    this.promptCommand();
  }

  private promptCommand(): void {
    this.rl.question(`📁 ${this.navigator.getCurrentPath()}> `, (input) => {
      this.processCommand(input.trim());
    });
  }

  private processCommand(input: string): void {
    const [command, ...args] = input.split(" ");

    switch (command.toLowerCase()) {
      case "criar":
        this.handleCreateCommand(args);
        break;
      case "entrar":
        this.handleEnterCommand(args);
        break;
      case "voltar":
        this.handleGoBackCommand();
        break;
      case "listar":
        this.handleListCommand();
        break;
      case "ajuda":
        this.showHelp();
        break;
      case "sair":
        this.handleExitCommand();
        break;
      default:
        console.log(
          `❌ Comando '${command}' não reconhecido. Digite 'ajuda' para ver os comandos disponíveis.`
        );
        this.promptCommand();
    }
  }

  private handleCreateCommand(args: string[]): void {
    if (args.length < 2) {
      console.log("❌ Uso: criar <arquivo|pasta> <nome>");
      this.promptCommand();
      return;
    }

    const [type, name] = args;

    if (type === "arquivo") {
      this.navigator.createFile(name);
    } else if (type === "pasta") {
      this.navigator.createDirectory(name);
    } else {
      console.log('❌ Tipo deve ser "arquivo" ou "pasta"');
    }

    this.promptCommand();
  }

  private handleEnterCommand(args: string[]): void {
    if (args.length < 1) {
      console.log("❌ Uso: entrar <nome>");
      this.promptCommand();
      return;
    }

    this.navigator.enterDirectory(args[0]);
    this.promptCommand();
  }

  private handleGoBackCommand(): void {
    this.navigator.goBack();
    this.promptCommand();
  }

  private handleListCommand(): void {
    this.navigator.listContents();
    this.promptCommand();
  }

  private showHelp(): void {
    console.log("\n📋 Comandos disponíveis:");
    console.log("  criar arquivo <nome>  - Cria um arquivo");
    console.log("  criar pasta <nome>    - Cria uma pasta");
    console.log("  entrar <nome>         - Entra em uma pasta");
    console.log("  voltar                - Volta para a pasta anterior");
    console.log("  listar                - Lista o conteúdo da pasta atual");
    console.log("  ajuda                 - Mostra esta ajuda");
    console.log("  sair                  - Sai do programa\n");
    this.promptCommand();
  }

  private handleExitCommand(): void {
    console.log("👋 Até logo!");
    this.rl.close();
    process.exit(0);
  }
}
