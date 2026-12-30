# Ninho

Caderneta digital infantil em React, TypeScript, Vite e Tailwind CSS. O projeto funciona de forma independente, sem ferramentas ou serviços do Figma Make.

## Desenvolvimento

Com Node.js 22 e pnpm instalados:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

O servidor fica disponível em http://127.0.0.1:8443. A variável `PORT` permite escolher outra porta.

## Verificação e publicação

```sh
pnpm run typecheck
pnpm test
pnpm run build
pnpm preview
```

O build gera `dist/`, que pode ser publicado em uma hospedagem estática. Para hospedar em um subdiretório, use `pnpm run build --base=/subdiretorio/`. O favicon e as ilustrações respeitam essa base.

O bloqueio de indexação está em `index.html` e `public/robots.txt`.

## Organização

- `src/domain/`: tipos, datas e regras de vacinação.
- `src/infrastructure/`: leitura, validação e gravação no armazenamento local.
- `src/hooks/`: estado e coordenação dos fluxos.
- `src/application/`: contrato utilizado pelas telas.
- `src/pages/`: telas da aplicação.
- `src/components/`: componentes visuais e modais.
- `tests/`: testes de persistência.

## Dados locais

Os registros são salvos no `localStorage` deste navegador. Use sempre o mesmo endereço: `localhost` e `127.0.0.1`, assim como portas diferentes, possuem armazenamentos separados. Limpar os dados do navegador remove os registros. Os lembretes são internos ao aplicativo, sem notificações ao dispositivo.
