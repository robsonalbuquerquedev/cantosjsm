# CantosJSM

**CantosJSM** ([cantosjsm.com.br](https://cantosjsm.com.br)) é um site de apoio à liturgia católica, mantido pela **Juventude de Santa Maria (JSM)**. Reúne cantos litúrgicos organizados pelo calendário da Igreja, guias de formação, histórias dos santos e devoções, tudo interligado para ajudar equipes de canto, grupos de jovens e comunidades a preparar a celebração.

O projeto é gratuito, comunitário e sem fins lucrativos.

## O que o site oferece

- **Cantos por tempo litúrgico:** Advento, Natal, Tempo Comum, Quaresma e Páscoa, cada um com página própria e cantos organizados pelas partes da Missa (Entrada, Ato Penitencial, Glória, Salmo, Aclamação, Ofertório, Santo, Cordeiro, Comunhão, Pós-Comunhão, Final, entre outras).
- **Cantos devocionais:** marianos, Espírito Santo, adoração, hinos e padroeiro.
- **Calendário litúrgico no código:** cálculo da Páscoa, tempos, cor litúrgica do dia, próximas celebrações e mistérios do Rosário do dia, tudo no fuso de Fortaleza.
- **Formação litúrgica:** artigos de estudo, celebrações e solenidades, gestos e símbolos, canto litúrgico vs. canto religioso.
- **Histórias dos Santos:** biografias completas e um explorador de santos.
- **Guias:** Guia Litúrgico e Guia do Rosário (terço interativo).
- **Institucional:** Sobre, Agradecimentos, Contato, Política de Privacidade e Termos de Uso.
- **Amigo Chocolate:** ferramenta de amigo secreto com sorteio transparente e modo secreto.
- **SEO:** metadados e canonical por página, JSON-LD no layout e `sitemap.xml` dinâmico gerado a partir dos dados.

## Tecnologias

- [Next.js](https://nextjs.org) (App Router, Server Components)
- [React](https://react.dev) e TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- [Vercel](https://vercel.com) (hospedagem), Google Analytics 4 e Google AdSense

O site não usa mais Firebase.

## Estrutura

```
src/
├── app/                  rotas (páginas, sitemap.ts, API routes)
├── components/           interface (home, tempos, liturgia, santos, guias...)
└── lib/                  dados e regras
    ├── liturgia.ts       calendário litúrgico
    ├── tempos.ts         tempos litúrgicos
    ├── partes.ts         partes da Missa
    ├── celebracoes.ts    celebrações e solenidades
    ├── devocionais.ts    devoções
    ├── santos.ts         lista de santos
    ├── historias-santos/ histórias completas
    └── rosario.ts        mistérios do Rosário
```

O conteúdo é guiado por dados: para adicionar um santo, uma celebração ou um texto, edite o arquivo correspondente em `src/lib` e registre-o. O `sitemap.xml` se atualiza sozinho.

## Rodando localmente

```bash
git clone https://github.com/robsonalbuquerquedev/cantosjsm.git
cd cantosjsm
npm install
npm run dev
```

Abra http://localhost:3000. Para conferir antes de publicar:

```bash
npm run build
```

## Variáveis de ambiente

Nenhuma é necessária para rodar o site. Apenas o Amigo Chocolate usa (configuradas na Vercel, nunca no repositório):

| Variável | Uso |
| --- | --- |
| `AMIGO_ADMIN_SENHA` | senha da área administrativa do sorteio |
| `AMIGO_SORTEIO` | resultado do sorteio (JSON ou Base64), mantido fora do Git |

## Deploy

Hospedado na Vercel; cada push na branch principal publica automaticamente. Páginas de conteúdo usam revalidação a cada hora (`revalidate = 3600`).

## Contribuição

Sugestões de cantos, correções e melhorias são bem-vindas: abra uma issue ou pull request, ou escreva pela página de [Contato](https://cantosjsm.com.br/contato).

## Direitos autorais

O design, os textos e o código pertencem à JSM. Letras protegidas são exibidas apenas em trechos permitidos; letras completas só quando de domínio público ou autorais. Detalhes nos [Termos de Uso](https://cantosjsm.com.br/termos-de-uso).

## Licença

[MIT License](LICENSE) para o código.
