import React, { useState } from 'react';
import { Script } from '../types';
import { CopyIcon, CheckIcon } from './Icons';

interface ScriptBlockProps {
  script: Script;
}

const ScriptBlock: React.FC<ScriptBlockProps> = ({ script }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (copied) return;
    navigator.clipboard.writeText(script.content);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="mt-4">
      <h5 className="font-semibold text-red-500">{script.label}</h5>
      <div className="relative mt-2 p-4 pr-12 border-l-4 border-red-400 bg-[#FAFAFA] rounded-r-lg">
        <p className="text-gray-800 italic">"{script.content}"</p>
        <button
          onClick={handleCopy}
          aria-label="Copiar script"
          className="absolute top-1/2 right-3 -translate-y-1/2 p-1 text-gray-500 hover:text-gray-900 transition-colors duration-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          {copied ? (
            <CheckIcon className="w-5 h-5 text-green-500" />
          ) : (
            <CopyIcon className="w-5 h-5" />
          )}
        </button>
      </div>
    </div>
  );
};

export default ScriptBlock;