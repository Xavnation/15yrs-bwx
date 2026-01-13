import React, { useState } from 'react';
import { SparklesIcon } from './Icons';
import { generateBirthdayMessage } from '../services/aiService';
import { MessageStyle, PartyDetails, RsvpData } from '../types';

interface RsvpFormProps {
  details: PartyDetails;
}

const RsvpForm: React.FC<RsvpFormProps> = ({ details }) => {
  const [formData, setFormData] = useState<RsvpData>({
    name: '',
    guests: 1,
    message: '',
    attending: true,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<MessageStyle>(MessageStyle.FUNNY);

  const handleAiGeneration = async () => {
    if (!formData.name) {
      alert("Por favor, digite seu nome primeiro para a IA personalizar a mensagem.");
      return;
    }

    setIsGenerating(true);
    const message = await generateBirthdayMessage(
      details.hostName,
      formData.name,
      selectedStyle
    );
    setFormData(prev => ({ ...prev, message }));
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, send to backend here
    setTimeout(() => {
      setSubmitted(true);
    }, 800);
  };

  if (submitted) {
    return (
      <div className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-lg mx-auto border border-party-100">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Presença Confirmada!</h3>
        <p className="text-gray-600">Obrigado, {formData.name}. Mal podemos esperar para celebrar com você!</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-8 text-sm text-gray-400 hover:text-gray-600 underline"
        >
          Enviar outra resposta
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Confirmar Presença</h2>
      <p className="text-center text-gray-500 mb-8">Por favor, confirme até dia 20 de Outubro.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Seu Nome</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-party-500 focus:ring-2 focus:ring-party-200 transition-all outline-none"
            placeholder="Ex: João Silva"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Acompanhantes</label>
            <select
              value={formData.guests}
              onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-party-500 focus:ring-2 focus:ring-party-200 transition-all outline-none bg-white"
            >
              {[0, 1, 2, 3, 4, 5].map(num => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Você vai?</label>
            <select
              value={formData.attending ? "yes" : "no"}
              onChange={(e) => setFormData({ ...formData, attending: e.target.value === "yes" })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-party-500 focus:ring-2 focus:ring-party-200 transition-all outline-none bg-white"
            >
              <option value="yes">Sim, com certeza!</option>
              <option value="no">Infelizmente não</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Deixe uma mensagem (Opcional)</label>
          
          {/* AI Generator Controls */}
          <div className="mb-3 bg-party-50 p-4 rounded-xl border border-party-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-sm text-party-800 font-medium flex items-center gap-2">
                <SparklesIcon />
                <span>Sem ideias? Use a IA:</span>
              </div>
              <div className="flex items-center gap-2 flex-1 sm:justify-end">
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value as MessageStyle)}
                  className="text-sm border-gray-200 rounded-lg py-1.5 px-3 focus:ring-party-500 focus:border-party-500"
                >
                  {Object.values(MessageStyle).map((style) => (
                    <option key={style} value={style}>{style}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleAiGeneration}
                  disabled={isGenerating || !formData.name}
                  className="bg-party-600 hover:bg-party-700 text-white text-sm px-4 py-2 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? 'Criando...' : 'Gerar'}
                </button>
              </div>
            </div>
          </div>

          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-party-500 focus:ring-2 focus:ring-party-200 transition-all outline-none"
            placeholder="Sua mensagem para o aniversariante..."
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-party-500 to-purple-600 hover:from-party-600 hover:to-purple-700 text-white font-bold py-4 rounded-xl shadow-lg transform transition-all hover:-translate-y-1"
        >
          Confirmar Presença
        </button>
      </form>
    </div>
  );
};

export default RsvpForm;