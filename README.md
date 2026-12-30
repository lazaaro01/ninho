<p align="center">
  <img src="public/brand/ninho-logo-transparent.png" alt="Logo do Ninho: um coração coral acolhido por um ninho amarelo" width="140" />
</p>

<h1 align="center">Ninho</h1>

<p align="center">Pequenos cuidados. Grandes histórias.</p>

<p align="center"><strong>Feito por <a href="https://github.com/lazaaro01">Lázaro Vasconcelos</a>.</strong></p>

Caderneta digital infantil para organizar vacinas, acompanhar o crescimento e guardar conquistas. Desenvolvida com React, TypeScript, Vite e Tailwind CSS, com uma landing page acolhedora e ilustrações em estilo massinha.

## Um pouco do visual

As imagens abaixo fazem parte da interface do projeto:

<table>
  <tr>
    <td align="center"><img src="public/ninho/baby.webp" alt="Ilustração infantil utilizada na landing e no perfil da criança" width="140" /><br /><strong>Um cantinho para cada criança</strong></td>
    <td align="center"><img src="public/ninho/vial.webp" alt="Frasco de vacina em estilo massinha" width="110" /><br /><strong>Vacinas organizadas</strong></td>
    <td align="center"><img src="public/ninho/ruler.webp" alt="Régua de crescimento em estilo massinha" width="110" /><br /><strong>Cada fase acompanhada</strong></td>
    <td align="center"><img src="public/ninho/tooth.webp" alt="Primeiro dentinho em estilo massinha" width="110" /><br /><strong>Conquistas para guardar</strong></td>
  </tr>
</table>

## Funcionalidades

- Landing page em `/`, com apresentação dos recursos e dúvidas frequentes expansíveis.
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

## Verificação e publicação

```sh
pnpm run typecheck
pnpm test
pnpm run build
pnpm preview
```

O build gera `dist/`, que pode ser publicado em uma hospedagem estática. Para hospedar em um subdiretório, use `pnpm run build --base=/subdiretorio/`. O favicon e as ilustrações respeitam essa base.

Na hospedagem, configure o fallback de SPA para servir `index.html` nas rotas da aplicação, incluindo `/app`. O servidor Vite já fornece esse comportamento no desenvolvimento e no preview.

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
- `docs/branding.md`: documentação e prompts da identidade visual.
- `tests/`: testes de persistência e rotas.

## Dados locais

Os registros são salvos no `localStorage` deste navegador. Use sempre o mesmo endereço: `localhost` e `127.0.0.1`, assim como portas diferentes, possuem armazenamentos separados. Limpar os dados do navegador remove os registros. Os lembretes são internos ao aplicativo, sem notificações ao dispositivo.
