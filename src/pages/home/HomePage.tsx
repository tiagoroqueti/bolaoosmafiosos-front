import React from 'react';

export function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-6 py-12">
        {/* Header de boas-vindas */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Bem-vindo ao Bolão Os Mafiosos! 🎯
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Sua plataforma completa para gerenciar bolões e apostas com os amigos.
            Prepare-se para a diversão!
          </p>
        </div>

        {/* Cards de funcionalidades futuras */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Bolões</h3>
              <p className="text-gray-600">
                Crie e participe de bolões esportivos com seus amigos
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Apostas</h3>
              <p className="text-gray-600">
                Faça suas apostas e acompanhe os resultados em tempo real
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Rankings</h3>
              <p className="text-gray-600">
                Veja sua posição no ranking e compete com os amigos
              </p>
            </div>
          </div>
        </div>

        {/* Seção de status */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Sistema em Desenvolvimento
          </h2>
          <p className="text-gray-600 mb-6">
            Estamos trabalhando duro para trazer as melhores funcionalidades para você!
            Em breve você poderá criar seus bolões e se divertir com os amigos.
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800">
              🚧 <strong>Em construção:</strong> Novas funcionalidades serão adicionadas em breve!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 