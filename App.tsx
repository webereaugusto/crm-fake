
import React, { useState, useEffect } from 'react';
import { Lead, EvolutionConfig } from './types';
import LeadForm from './components/LeadForm';
import ChatWindow from './components/ChatWindow';

const STORAGE_KEY = 'crm_leads_data';
const CONFIG_KEY = 'crm_evolution_config';

const App: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [showConfig, setShowConfig] = useState(false);
  const [config, setConfig] = useState<EvolutionConfig>({
    baseUrl: '',
    apiKey: '',
    instanceName: ''
  });

  // Load data from LocalStorage (Simulating Supabase for this demo scope, 
  // but easy to swap with real Supabase client)
  useEffect(() => {
    const savedLeads = localStorage.getItem(STORAGE_KEY);
    const savedConfig = localStorage.getItem(CONFIG_KEY);
    if (savedLeads) setLeads(JSON.parse(savedLeads));
    if (savedConfig) setConfig(JSON.parse(savedConfig));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  }, [leads]);

  const addLead = (name: string, phone: string) => {
    const newLead: Lead = {
      id: crypto.randomUUID(),
      name,
      phone,
      created_at: new Date().toISOString(),
    };
    setLeads([newLead, ...leads]);
  };

  const deleteLead = (id: string) => {
    setLeads(leads.filter(l => l.id !== id));
    if (selectedLead?.id === id) setSelectedLead(null);
  };

  const saveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
    setShowConfig(false);
    alert("Configuração Salva!");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-emerald-700 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          Evolution CRM Lite
        </h1>
        <button 
          onClick={() => setShowConfig(!showConfig)}
          className="bg-emerald-600 hover:bg-emerald-500 p-2 rounded-lg transition-colors"
        >
          Configurações API
        </button>
      </header>

      <main className="flex-1 container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Form & List */}
        <div className="lg:col-span-1 space-y-6">
          {showConfig ? (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold mb-4">Ajustes Evolution API</h3>
              <form onSubmit={saveConfig} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Base URL</label>
                  <input 
                    type="text" 
                    value={config.baseUrl} 
                    onChange={e => setConfig({...config, baseUrl: e.target.value})}
                    placeholder="https://api.seuservidor.com" 
                    className="w-full border p-2 rounded" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">API Key</label>
                  <input 
                    type="password" 
                    value={config.apiKey} 
                    onChange={e => setConfig({...config, apiKey: e.target.value})}
                    className="w-full border p-2 rounded" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Instância</label>
                  <input 
                    type="text" 
                    value={config.instanceName} 
                    onChange={e => setConfig({...config, instanceName: e.target.value})}
                    placeholder="Ex: MinhaEmpresa" 
                    className="w-full border p-2 rounded" 
                  />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Salvar</button>
              </form>
            </div>
          ) : (
            <>
              <LeadForm onAdd={addLead} />
              
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-50 bg-gray-50 font-semibold text-gray-700">
                  Lista de Leads ({leads.length})
                </div>
                <div className="max-h-[500px] overflow-y-auto">
                  {leads.length === 0 ? (
                    <p className="p-8 text-center text-gray-400">Nenhum lead cadastrado.</p>
                  ) : (
                    leads.map(lead => (
                      <div 
                        key={lead.id}
                        onClick={() => setSelectedLead(lead)}
                        className={`p-4 border-b border-gray-50 flex justify-between items-center cursor-pointer hover:bg-emerald-50 transition-colors ${selectedLead?.id === lead.id ? 'bg-emerald-50 border-l-4 border-l-emerald-600' : ''}`}
                      >
                        <div>
                          <p className="font-medium text-gray-800">{lead.name}</p>
                          <p className="text-sm text-gray-500">{lead.phone}</p>
                        </div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); deleteLead(lead.id); }}
                          className="text-gray-300 hover:text-red-500 p-1"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Column: Chat */}
        <div className="lg:col-span-2">
          {selectedLead && config.baseUrl ? (
            <ChatWindow lead={selectedLead} config={config} />
          ) : (
            <div className="h-[600px] bg-white rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 p-8 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              {config.baseUrl 
                ? "Selecione um lead para iniciar a conversa via WhatsApp." 
                : "Configure a Evolution API para ativar o chat."}
            </div>
          )}
        </div>
      </main>

      <footer className="bg-gray-100 text-gray-500 text-xs p-4 text-center">
        Evolution CRM Lite - Pronto para deploy no Vercel/Supabase
      </footer>
    </div>
  );
};

export default App;
