# Instalação para desenvolvimento no Windows
Instale Node.js 24, Rust estável para MSVC, Microsoft C++ Build Tools com o workload de desenvolvimento desktop, Windows SDK e Microsoft Edge WebView2 Runtime. Execute na raiz:

```powershell
npm ci
npm run tauri dev
```

Para gerar o executável de produção, execute `npm run tauri build -- --no-bundle`. O binário nativo fica em `src-tauri/target/release/clipador.exe`. O runtime WebView2 deve estar instalado no computador de destino. O instalador é um marco da fase 10.

Para usar o pacote desta compilação cruzada, extraia o ZIP inteiro em uma pasta local do Windows x64 com WebView2 Runtime e execute clipador.exe junto à WebView2Loader.dll fornecida.
