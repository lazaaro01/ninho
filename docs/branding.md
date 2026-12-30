# Identidade visual do Ninho

Símbolo: um coração coral acolhido por um ninho amarelo, sem fundo, em PNG transparente. O acabamento de massinha acompanha as ilustrações do aplicativo.

- Logo: `public/brand/ninho-logo-transparent.png`.
- Favicon: `public/favicon-ninho-transparent.png`; o novo nome evita reutilizar o ícone antigo em cache.
- Compatibilidade com o endereço anterior: `public/favicon.png`.
- Componente compartilhado: `src/components/Logo.tsx`.

O nome NINHO permanece como texto acessível ao lado do símbolo. O componente é utilizado na landing page e na caderneta, sem fundo ou recorte arredondado aplicado por CSS. A imagem também é definida como ícone de atalho em dispositivos Apple.

## Geração

Imagem produzida com a ferramenta nativa de geração de imagens. Sem uso de API ou script externo.

Prompt original:

> Use case: logo-brand. Create ONE final production app brand icon for NINHO, a Brazilian digital child care journal. No text, no letters. A simple iconic cozy nest cradling ONE small coral pink heart. The nest is warm cream/golden yellow, composed of just 3 broad smooth rounded strokes. The heart sits inside the nest. Both centered on a solid deep teal #087b70 rounded-square tile, large corner radius, with only a narrow transparent margin around the tile. Friendly polished soft 3D clay/cartoon style matching a warm baby journal with cream, mint, pastel coral and butter yellow. Bold simple silhouette and strong light/dark contrast, clearly readable at favicon size. Frontal view, minimal restrained clay depth, smooth matte surface, subtle highlights. Exactly one centered logo icon filling 90 percent of a square canvas, fully visible, with transparent outside corners. No scene, no mockup, no extra symbols, no decorative floating objects, no gradients behind tile, no typography, no watermark. Save the final PNG so it can be used directly as both the website brand mark and favicon.

Refinamento intermediário do fundo:

> Use case: precise-object-edit. This is the edit target, a Ninho app logo. Preserve exactly the pink coral clay heart, the butter-yellow clay nest, their current size, placement and friendly 3D design. Fix ONLY the teal background: it must be a clean fully opaque solid #087b70 teal background, edge to edge on the entire square canvas, with no transparency, no black areas, no cutout holes, no speckles, no noise. Remove all existing border artifacts and transparent patches by replacing the backdrop with uniform solid teal. No text, no extra elements. A clean final app icon, fully opaque PNG. Background color must be consistent all the way to every edge.

Remoção final do fundo, com transparência real:

> Use case: background-extraction. Edit target: the supplied Ninho logo. Remove ALL of the solid green/teal background completely and replace it with genuine transparent alpha. Preserve exactly the existing coral pink clay heart and butter-yellow clay nest, all of their shapes, colors, lighting, soft shading, proportions and 3D clay style. Keep only the nest and heart as a clean isolated cutout. No green tile, no green fringe, no badge, no square, no border, no background color, no backdrop, no new objects, no text. Center the isolated logo on a square transparent canvas with a modest safe margin, making the nest and heart together occupy about 85 percent of the canvas width for good legibility as a favicon. The objects themselves must be fully opaque; transparency only outside the nest/heart silhouette. Output PNG with real transparency.
