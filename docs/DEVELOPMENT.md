# Desenvolvimento
Use o checkout existente. O cliente em src/catalog.ts tipa as chamadas IPC. Os handlers em src-tauri/src/main.rs escolhem o catálogo do perfil e delegam a persistência a src-tauri/src/lib.rs. Ao alterar uma assinatura, atualize o cliente e o handler juntos. Para mudar o banco, escreva uma migração e um teste de reabertura.

Use npm ci para restaurar o lockfile e npm run build para validar TypeScript e gerar dist. npm run dev inicia apenas o frontend. Use npm run tauri dev para trabalhar com dados reais. Na instância de preparação, as ferramentas Rust estão em /workspace/.clipador-tools e o arquivo /tmp/clipador-env ativa a sessão de compilação.
