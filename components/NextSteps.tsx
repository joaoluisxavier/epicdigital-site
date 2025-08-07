import React from 'react';
import { WhatsAppIcon, InstagramIcon, PortfolioIcon, ExternalLinkIcon } from './Icons';

interface ActionButtonProps {
    href: string;
    icon: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({ href, icon, children, className = '' }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-3 px-5 py-3 font-semibold text-white bg-gray-800 rounded-lg shadow-sm transition-all duration-300 hover:bg-red-500 hover:shadow-lg hover:shadow-red-500/20 focus:outline-none focus:ring-4 focus:ring-red-300 ${className}`}
    >
        {icon}
        <span>{children}</span>
    </a>
);


const NextSteps: React.FC = () => {
    return (
        <section className="bg-white border border-gray-200 rounded-2xl shadow-lg shadow-gray-900/5 overflow-hidden">
            <header className="p-6 bg-gray-50/70 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 tracking-wide">
                    Próximos Passos & Recursos Adicionais
                </h2>
            </header>

            <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8 md:gap-12">
                
                <div className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-800">Contato Direto e Suporte</h3>
                    <p className="text-gray-600 leading-relaxed">
                        "Ainda com dúvidas? Ou quer discutir uma estratégia específica para o seu negócio? Minha equipe e eu estamos a apenas um clique de distância."
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-2">
                        <ActionButton href="https://wa.me/5500000000000" icon={<WhatsAppIcon className="w-5 h-5" />}>
                            Falar no WhatsApp
                        </ActionButton>
                        <ActionButton href="https://instagram.com/epicdigital" icon={<InstagramIcon className="w-5 h-5 stroke-white" />}>
                            Seguir no Instagram
                        </ActionButton>
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-800">Explore Mais</h3>
                    <p className="text-gray-600 leading-relaxed">
                        "Veja na prática como aplicamos estes e outros conceitos para gerar resultados para nossos parceiros."
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-2">
                         <ActionButton href="/#portfolio" icon={<PortfolioIcon className="w-5 h-5" />}>
                            Ver Nosso Portfólio
                        </ActionButton>
                        <ActionButton href="/" icon={<ExternalLinkIcon className="w-5 h-5" />}>
                            Voltar para o Site
                        </ActionButton>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default NextSteps;
