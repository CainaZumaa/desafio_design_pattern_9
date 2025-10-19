# 📁 Sistema de Arquivos Simples

Um simulador de sistema de arquivos em console desenvolvido em TypeScript.

## 🚀 Como usar

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Ou compilar e executar
npm run build
npm start
```

## 📋 Comandos

- `criar arquivo <nome>` - Cria um arquivo
- `criar pasta <nome>` - Cria uma pasta
- `entrar <nome>` - Entra em uma pasta
- `voltar` - Volta para a pasta anterior
- `listar` - Lista o conteúdo da pasta atual
- `ajuda` - Mostra os comandos disponíveis
- `sair` - Sai do programa

## 🏗️ Arquitetura

O projeto utiliza o padrão **Composite** para representar a estrutura hierárquica de arquivos e pastas, permitindo tratamento uniforme de elementos individuais e compostos.

### Estrutura

```
src/
├── FileSystemItem.ts    # Interface abstrata
├── File.ts             # Implementação para arquivos
├── Directory.ts        # Implementação para pastas
├── FileSystemNavigator.ts # Navegação e operações
├── CommandProcessor.ts # Processamento de comandos
└── index.ts           # Ponto de entrada
```

## 🎯 Funcionalidades

- ✅ Criação de arquivos e pastas
- ✅ Navegação hierárquica
- ✅ Listagem recursiva de conteúdo
- ✅ Interface de console intuitiva
- ✅ Validação de comandos
