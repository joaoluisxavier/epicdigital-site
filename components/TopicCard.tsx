import React from 'react';
import { CourseTopic, ActionItem } from '../types';
import { BrainIcon, BoltIcon } from './Icons';
import ScriptBlock from './ScriptBlock';

interface TopicCardProps {
  topic: CourseTopic;
}

const Section: React.FC<{
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}> = ({ icon, title, children }) => (
  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
    <div className="flex items-center gap-3 text-red-500 flex-shrink-0">
      {icon}
      <h3 className="text-xl font-bold sm:hidden">{title}</h3>
    </div>
    <div className="w-full pl-10 sm:pl-0">
      <h3 className="text-xl font-bold text-red-500 hidden sm:block mb-3">{title}</h3>
      <div className="space-y-4 text-gray-700 leading-relaxed">{children}</div>
    </div>
  </div>
);

const ActionDetail: React.FC<{ item: ActionItem }> = ({ item }) => (
  <div className="py-4 first:pt-0 last:pb-0">
    <h4 className="font-bold text-lg text-gray-800">{item.title}</h4>
    {item.description && <div className="mt-2 text-gray-600">{item.description}</div>}
    {item.scripts && (
      <div className="mt-2 space-y-4">
        {item.scripts.map((script, index) => (
          <ScriptBlock key={index} script={script} />
        ))}
      </div>
    )}
  </div>
);

const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  return (
    <article className="bg-white border border-gray-200 rounded-2xl shadow-lg shadow-gray-900/5 overflow-hidden transition-all duration-300 hover:border-red-400 hover:shadow-xl hover:shadow-red-500/10">
      <header className="p-6 flex items-start gap-5 bg-gray-50/70 border-b border-gray-200">
        <div className="flex-shrink-0 w-12 h-12 bg-red-50 border border-red-200 rounded-full flex items-center justify-center text-red-500">
            {topic.icon}
        </div>
        <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-wide">
                <span className="text-gray-600 font-semibold">TÓPICO {topic.id}:</span> {topic.title}
            </h2>
        </div>
      </header>

      <div className="p-6 md:p-8 grid gap-8">
        <Section icon={<BrainIcon className="h-6 w-6" />} title={topic.mindset.title}>
          {topic.mindset.content}
        </Section>
        
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

        <Section icon={<BoltIcon className="h-6 w-6" />} title={topic.action.title}>
          {topic.action.content && <div>{topic.action.content}</div>}
          {topic.action.items && (
            <div className="space-y-4 divide-y divide-gray-200 -mt-4">
              {topic.action.items.map((item, index) => (
                <ActionDetail key={index} item={item} />
              ))}
            </div>
          )}
        </Section>
      </div>
    </article>
  );
};

export default TopicCard;