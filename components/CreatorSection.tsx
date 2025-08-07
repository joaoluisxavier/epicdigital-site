import React from 'react';
import { QuoteIcon } from './Icons';

const CreatorSection: React.FC = () => {
    return (
        <section className="bg-white border border-gray-200 rounded-2xl shadow-lg shadow-gray-900/5 overflow-hidden p-6 md:p-8 relative">
            <QuoteIcon className="absolute top-4 right-6 w-16 h-16 text-gray-100" style={{ zIndex: 0 }} />
            <div className="relative" style={{ zIndex: 1 }}>
                <h3 className="font-bold text-xl mb-4 text-gray-800">Uma Palavra do Fundador</h3>
                <blockquote className="space-y-4">
                    <p className="text-lg italic text-gray-700 leading-relaxed">
                        “Este playbook não é teoria. É o resultado de anos de trincheira, testando o que funciona e o que não funciona no campo de batalha das vendas. Use-o não como um guia, mas como um arsenal. O sucesso está na execução.”
                    </p>
                    <footer className="text-right font-semibold text-gray-900 not-italic">
                        — João Xavier, Fundador, Epic Digital
                    </footer>
                </blockquote>
            </div>
        </section>
    );
};

export default CreatorSection;