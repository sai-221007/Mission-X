import React from 'react';
import { X, Keyboard } from 'lucide-react';

interface ShortcutModalProps {
  onClose: () => void;
}

export const ShortcutModal: React.FC<ShortcutModalProps> = ({ onClose }) => {
  const shortcuts = [
    { key: 'N', desc: 'Create new classified mission' },
    { key: '1 - 6', desc: 'Switch tactical sectors' },
    { key: 'Space', desc: 'Start / Pause active Focus Protocol' },
    { key: 'M', desc: 'Toggle synthetic sound effects' },
    { key: '?', desc: 'Toggle keybinding cheatsheet' },
    { key: 'Esc', desc: 'Dismiss active dialog or drawer' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="tactical-panel w-full max-w-md p-6 bg-slate-950 border border-slate-700 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <Keyboard className="w-5 h-5 text-emerald-400" />
          <h3 className="font-display text-base font-bold text-white tracking-wide">
            TACTICAL KEYBINDINGS
          </h3>
        </div>

        <div className="space-y-2 mb-6">
          {shortcuts.map((sc, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-800 text-xs font-mono"
            >
              <span className="text-slate-300">{sc.desc}</span>
              <kbd className="px-2 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-700 font-bold">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="btn-tactical btn-secondary w-full py-2 text-xs"
        >
          CLOSE PROTOCOL
        </button>
      </div>
    </div>
  );
};
