# Segurança
O núcleo escolhe o caminho do catálogo. O frontend transmite nomes e IDs, nunca SQL ou caminhos. Queries usam parâmetros e a interface renderiza nomes como texto. A janela principal utiliza conteúdo empacotado e CSP local. Esta fase não requer shell, APIs pagas ou credenciais.

O banco depende das permissões do perfil do usuário. SQLite protege transações interrompidas. Backup contra perda de disco e recuperação de mídia exigem validação posterior.
