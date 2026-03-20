# App host de exemplo (teste de embed na Vercel)

Aplicação React mínima para testar o uso do **Genial Crédito Consignado Canal** dentro de outra aplicação, em uma rota específica (`/credito-consignado`), via **iframe**.

## Como testar

### 1. Deploy do Canal (este repositório principal)

1. No repositório raiz (`Genial.Credito.Consignado.Canal.Web`), faça deploy na Vercel (conecte o repo e use o root como diretório do projeto).
2. Configure as variáveis de ambiente no projeto Vercel do canal:
   - `VITE_API_BASE_URL`
   - `VITE_LIVENESS_HOSTNAME`
   - `VITE_LIVENESS_HOSTKEY`
3. Anote a URL do deploy (ex.: `https://genial-canal-xxx.vercel.app`).

### 2. Deploy desta app host

1. Entre na pasta: `cd examples/host-app-vercel`.
2. Instale dependências: `npm install`.
3. Crie um arquivo `.env` com:
   ```env
   VITE_CANAL_URL=https://genial-canal-xxx.vercel.app
   ```
   (use a URL real do canal.)
4. Para deploy na Vercel:
   - Pode criar um **novo projeto Vercel** apontando para a pasta `examples/host-app-vercel` (ou para um repo que contenha só essa pasta).
   - Ou, na raiz do monorepo, configurar um projeto que faça build apenas desta app (avançado).
   - Na Vercel, defina a variável de ambiente `VITE_CANAL_URL` com a URL do canal.
5. Após o deploy, acesse `https://sua-host-app.vercel.app/credito-consignado` — o canal será exibido em iframe.

### Teste local

- Terminal 1 (canal): na raiz do projeto, `npm run dev` (porta 5173).
- Terminal 2 (host): em `examples/host-app-vercel`, `npm run dev` (porta 5174).
- Abra `http://localhost:5174/credito-consignado`. Por padrão o iframe aponta para `http://localhost:5173`; se tiver `.env` com `VITE_CANAL_URL`, usa essa URL.

## Observações

- **CORS:** O backend da API do canal precisa permitir a origem de onde o canal é servido (ex.: URL do deploy do canal na Vercel), não a origem da app host.
- **Unico (liveness):** O domínio que serve o canal (ex.: `genial-canal-xxx.vercel.app`) deve estar permitido no projeto Unico.
- Para produção, a outra “cia” faria o mesmo: uma rota na aplicação deles que carrega um iframe com a URL do canal (ou com o canal em subpath no mesmo domínio, conforme `docs/EMBEDDING.md`).
