/**
 * Rota que exibe o Canal Genial Crédito Consignado em um iframe.
 * A URL do canal é configurada via variável de ambiente VITE_CANAL_URL.
 * Ex.: na Vercel, defina VITE_CANAL_URL=https://seu-canal.vercel.app
 */
const canalUrl = import.meta.env.VITE_CANAL_URL || 'http://localhost:5173';

export function CreditoConsignadoEmbed() {
  return (
    <div style={{ width: '100%', height: '100vh', margin: 0, padding: 0 }}>
      <iframe
        title="Genial Crédito Consignado Canal"
        src={canalUrl}
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
        }}
      />
    </div>
  );
}
