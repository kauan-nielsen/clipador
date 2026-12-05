# Estado do desenvolvimento
- [x] Fase 0. Checkout vazio auditado, arquitetura, decisões, riscos e critérios documentados.
- [~] Fase 1. Dashboard, navegação, catálogo SQLite, criação, abertura e favoritos implementados. Executável Windows x64 compilado por cross-build com Rust 1.100.1 e MinGW-w64.
- [x] Um teste Rust de persistência aprovado. Inclui validação de nome e atualização de projeto inexistente.
- [x] TypeScript e build Vite de produção aprovados. Um smoke de navegação com Chromium headless aprovado.
- [x] Binário PE32+ GUI e DLL WebView2Loader x64 identificados. ZIP lido e verificado.
- [!] Aceitação integrada no Windows pendente. Esta máquina Linux não tem Windows nem WebView2 Runtime de Windows para executar o binário. Os testes executados passaram.
- [ ] Próxima atividade: executar o roteiro de aceitação em docs/TESTING.md num Windows com WebView2.
- [ ] Fases 2–10 pendentes. Importação, player, timeline, IA e renderização entram após a validação da fundação.
