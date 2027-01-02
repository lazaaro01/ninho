<h1 align="center">Ninho</h1>

<p align="center">Pequenos cuidados. Grandes histórias.</p>

<p align="center"><strong>Feito por <a href="https://github.com/lazaaro01">Lázaro Vasconcelos</a>.</strong></p>

Caderneta digital infantil para organizar vacinas, acompanhar o crescimento e guardar conquistas. Desenvolvida com React, TypeScript, Vite e Tailwind CSS, com uma landing page acolhedora e ilustrações em estilo massinha.

## Capturas de tela

Prints reais do projeto em execução. O aplicativo aparece com os dados fictícios de demonstração.

### Landing page · `/`

Primeira seção da apresentação do Ninho, com a chamada principal e acesso à caderneta.

![Primeira seção da landing page do Ninho](.github/screenshots/landing-page.jpg)

### Aplicativo mobile · `/app`

Tela inicial da caderneta em uma tela mobile, com perfil da criança, próxima vacina, conquistas e navegação inferior. Os dados exibidos são fictícios.

<p align="center">
  <img src=".github/screenshots/aplicativo-mobile.jpg" alt="Tela inicial do aplicativo Ninho na versão mobile com dados de demonstração" width="320" />
</p>

## Funcionalidades

- Landing page em `/`, com apresentação dos recursos e dúvidas frequentes expansíveis.
- Política de privacidade em `/privacidade`, com acesso pelo footer da landing e pelas configurações da caderneta.
- Caderneta em `/app`, com cadastro e alternância entre perfis de crianças.
- Vacinação organizada por idade, situação, histórico e lembretes internos.
- Registros de crescimento, gráficos de peso e altura, consultas e sono.
- Álbum de conquistas, fotos e comprovantes de aplicação.
- Relatório de vacinação para compartilhar ou salvar em PDF pela impressão do navegador.
- Persistência no `localStorage`, mantendo os registros ao recarregar a página.

## Desenvolvimento

Com Node.js 22 e pnpm instalados:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

O servidor fica disponível em http://127.0.0.1:8443. A variável `PORT` permite escolher outra porta.

A apresentação do Ninho fica em `/`, e a caderneta em `/app`. Os botões da apresentação abrem o aplicativo, que continua usando os mesmos registros locais. As dúvidas frequentes podem ser expandidas na própria landing page.

A página `/privacidade` descreve o funcionamento atual: registros locais, opções de exclusão e exportação, limitações da versão, serviços externos e contato do responsável pelo projeto.

## Verificação e publicação

```sh
pnpm run typecheck
pnpm test
pnpm run build
pnpm preview
```

O build gera `dist/`, que pode ser publicado em uma hospedagem estática. Para hospedar em um subdiretório, use `pnpm run build --base=/subdiretorio/`. O favicon e as ilustrações respeitam essa base.

Na Vercel, o arquivo `vercel.json` já configura o build, o diretório `dist/` e o fallback de SPA para servir `index.html` nas rotas da aplicação, incluindo `/app`. Em outras hospedagens, configure esse mesmo fallback. O servidor Vite já fornece esse comportamento no desenvolvimento e no preview.

As imagens de `public/` são versionadas como arquivos comuns do Git para chegar completas ao deploy, sem depender de suporte a Git LFS na hospedagem. O build verifica se há ponteiros LFS nos recursos públicos e interrompe a publicação com uma mensagem clara caso encontre algum. As capturas do README em `.github/screenshots/` continuam usando LFS.

O bloqueio de indexação está em `index.html` e `public/robots.txt`.

## Organização

- `src/domain/`: tipos, datas e regras de vacinação.
- `src/infrastructure/`: leitura, validação e gravação no armazenamento local.
- `src/hooks/`: estado e coordenação dos fluxos.
- `src/application/`: contrato utilizado pelas telas.
- `src/pages/`: telas da aplicação.
- `src/routing/`: identificação das rotas da apresentação e da caderneta.
- `src/components/`: componentes visuais e modais.
- `public/brand/`: logo do Ninho em PNG transparente.
- `.github/screenshots/`: prints da landing page e do aplicativo mobile utilizados neste README.
- `tests/`: testes de persistência e rotas.

## Dados locais

Os registros são salvos no `localStorage` deste navegador. Use sempre o mesmo endereço: `localhost` e `127.0.0.1`, assim como portas diferentes, possuem armazenamentos separados. Limpar os dados do navegador remove os registros. Os lembretes são internos ao aplicativo, sem notificações ao dispositivo.
