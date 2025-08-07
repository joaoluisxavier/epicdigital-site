import React from 'react';
import { COURSE_DATA } from './constants';
import TopicCard from './components/TopicCard';
import NextSteps from './components/NextSteps';
import CreatorSection from './components/CreatorSection';

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans flex flex-col">
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative isolate">
        
        <div 
          aria-hidden="true" 
          className="absolute inset-x-0 top-0 -z-10 transform-gpu overflow-hidden blur-3xl"
        >
          <div 
            className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff5555] to-[#ff8080] opacity-20" 
            style={{
              clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'
            }}
          />
        </div>

        <header className="text-center mb-16 md:mb-24">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight tracking-tighter">
            O Playbook de Vendas da Epic Digital
          </h1>
          <p className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">
              O Método em 5 Passos Para Converter Leads em Clientes
            </span>
          </p>
          <p className="mt-8 max-w-3xl mx-auto text-lg sm:text-xl text-gray-600">
            Um guia prático para empreendedores que não têm tempo a perder.
          </p>
        </header>

        <div className="space-y-12">
          {COURSE_DATA.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
          <CreatorSection />
          <NextSteps />
        </div>
        
        <div 
            aria-hidden="true" 
            className="absolute inset-x-0 bottom-0 -z-10 transform-gpu overflow-hidden blur-3xl"
        >
          <div 
            className="relative left-[calc(50%+15rem)] aspect-[1155/678] w-[36.125rem] translate-x-1/2 rotate-[-60deg] bg-gradient-to-tr from-[#ca0000] to-[#ff5555] opacity-20"
            style={{
              clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'
            }}
          />
        </div>
      </main>

      <footer className="py-8 text-center text-gray-600 text-sm border-t border-gray-200">
        <p>&copy; {new Date().getFullYear()} Playbook de Vendas. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;