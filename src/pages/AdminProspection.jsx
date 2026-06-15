import { useEffect, useState } from 'react';
import {
  searchColdLeads,
  getColdLeads,
  updateColdLeadStatus,
} from '../services/prospectionService.js';

const statusOptions = [
  { value: 'novo', label: 'Novo' },
  { value: 'interessante', label: 'Interessante' },
  { value: 'contatado', label: 'Contatado' },
  { value: 'sem_interesse', label: 'Sem interesse' },
  { value: 'cliente_potencial', label: 'Cliente potencial' },
  { value: 'descartado', label: 'Descartado' },
];

export default function AdminProspection() {
  const [form, setForm] = useState({ category: '', city: '', state: '' });
  const [leads, setLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setLeads(getColdLeads());
  }, []);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsLoading(true);

    try {
      const results = await searchColdLeads(form);
      setLeads(results);
    } finally {
      setIsLoading(false);
    }
  }

  function handleStatusChange(leadId, status) {
    const updatedLead = updateColdLeadStatus(leadId, status);

    if (updatedLead) {
      setLeads((currentLeads) =>
        currentLeads.map((lead) => (lead.id === leadId ? updatedLead : lead)),
      );
    }
  }

  return (
    <section className="admin-page">
      <div className="admin-header">
        <p className="eyebrow">Admin</p>
        <h1>Prospecção</h1>
        <p>Busca simulada de leads frios, preparada para futura integração com FastAPI.</p>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <label>
          Categoria da Empresa
          <input
            name="category"
            value={form.category}
            onChange={updateField}
            placeholder="Restaurante, clínica, academia..."
            required
          />
        </label>

        <label>
          Cidade
          <input name="city" value={form.city} onChange={updateField} required />
        </label>

        <label>
          Estado
          <input
            name="state"
            value={form.state}
            onChange={updateField}
            maxLength="2"
            placeholder="SP"
            required
          />
        </label>

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Buscando...' : 'Buscar Leads Frios'}
        </button>
      </form>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Empresa</th>
              <th>Categoria</th>
              <th>Cidade/UF</th>
              <th>WhatsApp</th>
              <th>Site</th>
              <th>Avaliação</th>
              <th>Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td>
                  <strong>{lead.companyName}</strong>
                  <span>{lead.reason}</span>
                </td>
                <td>{lead.category}</td>
                <td>
                  {lead.city}/{lead.state}
                </td>
                <td>
                  <a href={`https://wa.me/${lead.whatsapp}`} target="_blank" rel="noreferrer">
                    Abrir
                  </a>
                </td>
                <td>
                  {lead.hasWebsite ? (
                    <a href={lead.website} target="_blank" rel="noreferrer">
                      Site
                    </a>
                  ) : (
                    'Sem site'
                  )}
                </td>
                <td>
                  {lead.rating} ({lead.reviewsCount})
                </td>
                <td>
                  <span className={`score score-${lead.scoreLabel}`}>{lead.opportunityScore}</span>
                </td>
                <td>
                  <select
                    value={lead.status}
                    onChange={(event) => handleStatusChange(lead.id, event.target.value)}
                  >
                    {statusOptions.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}

            {!leads.length && (
              <tr>
                <td colSpan="8">Nenhum lead frio encontrado ainda.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
