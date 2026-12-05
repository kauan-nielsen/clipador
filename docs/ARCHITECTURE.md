# Arquitetura
Na fundação, React apresenta projetos recentes e favoritos. O cliente TypeScript chama comandos nomeados de Tauri 2. Rust valida entradas e abre um catálogo SQLite no diretório de dados do aplicativo. Cada projeto tem um identificador estável. O catálogo registra criação e última abertura.

Na fase 2, um módulo Rust controlará FFprobe e FFmpeg por argumentos separados. Os arquivos de mídia ficam em disco. A partir da fase 4, workers Python recebem tarefas estruturadas. O editor mantém decisões de edição separadas dos originais.
