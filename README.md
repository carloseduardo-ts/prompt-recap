# Prompt Recap

Retrospectiva do ano a partir da exportação de dados do Claude ou do ChatGPT, em telas animadas, com imagem para story ou post no Instagram.

Feito com React, TypeScript e Vite. Não há backend: o `.zip` (ou `conversations.json`) é lido e analisado no navegador e não é enviado a nenhum servidor.

## Rodar

No VS Code, com a extensão Dev Containers: abra a paleta de comandos e escolha "Dev Containers: Reopen in Container". O app sobe sozinho.

Com Docker:

```sh
docker compose up
```

Com Node 22 ou mais novo:

```sh
npm install
npm run dev
```

Abra http://localhost:5173/claude ou http://localhost:5173/chatgpt. Sem um arquivo exportado, use "Ver exemplo".

## Outros comandos

- `npm test`: testes da análise e da leitura do arquivo
- `npm run build`: gera o site estático em `dist/`, com uma página por rota

## Publicar

No Cloudflare Workers, conecte o repositório e use `npm run build` como comando de build e `npx wrangler deploy` como comando de deploy. A configuração fica em `wrangler.jsonc`.

Variáveis de build:

- `NODE_VERSION`: `24`
- `SITE_URL`: endereço público do site (ex.: `https://exemplo.com`), usado na prévia do link

Os cabeçalhos de segurança ficam em `public/_headers`, e o desvio de `/` para `/claude`, em `public/_redirects`.

## Onde mexer

- `src/lib/providers.ts`: rotas e nomes (Claude e ChatGPT)
- `src/styles/base.css`: paleta de cada rota
- `src/lib/readExport.ts`: leitura do arquivo; o formato do ChatGPT é convertido em `chatgptExport.ts`
- `src/lib/analyze.ts`: cálculos da retrospectiva
- `src/lib/vocabulary.ts`: palavras ignoradas e palavras de cada perfil, em todos os idiomas
- `src/i18n/`: textos em português, inglês e espanhol
- `src/components/slides.tsx`: conteúdo das telas
- `src/lib/shareImage.ts`: desenho da imagem do Instagram

## Adicionar um idioma

1. Copie `src/i18n/en.tsx` e traduza os textos. O TypeScript acusa o que faltar.
2. Registre o idioma em `MESSAGES` e `LANGUAGES`, em `src/i18n/index.tsx`.
3. Acrescente as palavras dele em `src/lib/vocabulary.ts`, para os temas e o perfil funcionarem.

## Contribuições

Contribuições são bem-vindas. Sinta-se à vontade para abrir uma issue ou enviar um pull request.

## Aviso

Projeto independente, sem vínculo com a Anthropic nem com a OpenAI. Claude é uma marca da Anthropic e ChatGPT é uma marca da OpenAI.
