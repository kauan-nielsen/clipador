# Validação da fundação
Na raiz, execute:
```sh
cargo test --locked --manifest-path src-tauri/Cargo.toml --no-default-features
npm run build
python3 tests/browser.py
```
O teste Rust usa um banco temporário real e verifica validação do nome, criação, favoritos, persistência após reabertura e erro para ID inexistente. O teste de navegação usa Python, Playwright e Chromium headless. Ele carrega o bundle de produção, percorre o menu e verifica o aviso de indisponibilidade do IPC fora do desktop.

Aceitação no Windows: execute o binário, crie um projeto, marque como favorito, feche o processo e reabra. Confirme que o projeto mantém seu nome, abre na tela de detalhes e aparece em Favoritos. Retire a estrela e confira a lista novamente.
