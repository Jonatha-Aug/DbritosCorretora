import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const storageKey = 'd-britos-cookie-consent';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!localStorage.getItem(storageKey));
  }, []);

  function saveChoice(choice) {
    localStorage.setItem(storageKey, choice);
    setVisible(false);
  }

  if (!visible) {
    return null;
  }

  return (
    <aside className="cookie-banner" aria-label="Aviso de cookies">
      <p>
        Este site utiliza cookies para melhorar sua experiência, analisar acessos e apoiar
        futuras ações de atendimento e marketing. Ao continuar navegando, você concorda com
        nossa Política de Privacidade.
      </p>

      <div className="cookie-actions">
        <button type="button" onClick={() => saveChoice('accepted')}>
          Aceitar
        </button>
        <button type="button" className="button-secondary" onClick={() => saveChoice('declined')}>
          Recusar
        </button>
        <Link className="button-link" to="/politica-privacidade">
          Ver Política
        </Link>
      </div>
    </aside>
  );
}
