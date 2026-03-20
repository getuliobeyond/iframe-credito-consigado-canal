import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h1>App host de exemplo</h1>
      <p>
        Esta é uma aplicação mínima para testar o embed do <strong>Genial Crédito Consignado Canal</strong> em uma rota.
      </p>
      <p>
        <Link to="/credito-consignado" style={{ color: '#0066cc' }}>
          Ir para /credito-consignado (Canal em iframe)
        </Link>
      </p>
    </div>
  );
}
