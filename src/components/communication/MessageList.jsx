import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Badge } from '../ui/Badge';
import {
  Globe,
  Languages,
  FileText,
  Download,
  CheckCheck,
  Sparkles,
} from 'lucide-react';

export function MessageList({ messages = [], activeLanguageCode = 'en' }) {
  const { t, currentLanguage } = useLanguage();
  const targetLang = activeLanguageCode || currentLanguage?.code || 'en';
  // State to track which messages have translation toggled on/off
  // By default, if the message was sent in a different language than activeLanguageCode, show translation
  const [translatedState, setTranslatedState] = useState({});

  const toggleTranslation = (id) => {
    setTranslatedState((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getRoleBadgeVariant = (role) => {
    if (role === 'Teacher') return 'success';
    if (role === 'Parent') return 'purple';
    if (role === 'Admin') return 'warning';
    return 'info';
  };

  return (
    <div className="space-y-4 p-4">
      {messages.map((msg) => {
        const isOriginalLanguage = msg.originalLanguage === activeLanguageCode;
        // Check if user toggled or by default translate if different
        const showTranslation =
          translatedState[msg.id] !== undefined
            ? translatedState[msg.id]
            : !isOriginalLanguage;

        const translatedText =
          msg.translations && msg.translations[targetLang]
            ? msg.translations[targetLang]
            : (t(msg.originalText) !== msg.originalText ? t(msg.originalText) : msg.originalText);

        const roleStyle =
          msg.senderRole === 'Teacher'
            ? 'border-emerald-200 bg-emerald-50/20'
            : msg.senderRole === 'Parent'
            ? 'border-purple-200 bg-purple-50/20'
            : 'border-blue-200 bg-blue-50/20';

        return (
          <div
            key={msg.id}
            className={`p-4 rounded-2xl border bg-white shadow-2xs transition-all ${roleStyle}`}
          >
            {/* Header: Sender, Role Badge, Timestamp, Language */}
            <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                  {msg.senderName
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <span className="text-xs font-bold text-slate-900 font-heading">
                  {msg.senderName}
                </span>
                <Badge variant={getRoleBadgeVariant(msg.senderRole)} size="sm">
                  {msg.senderRole}
                </Badge>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono">
                <span>{msg.timestamp}</span>
                <span className="flex items-center gap-1 bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded text-[10px]">
                  <Globe className="w-3 h-3 text-slate-400" />
                  Lang: {msg.originalLanguage.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Message Body */}
            <div className="text-xs text-slate-800 leading-relaxed font-normal">
              {showTranslation ? (
                <div className="space-y-1.5">
                  <div className="text-slate-900 font-medium">
                    {translatedText}
                  </div>
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-500 italic">
                    <span className="font-semibold not-italic text-slate-600 block text-[10px] uppercase font-mono mb-0.5">
                      Original Text ({msg.originalLanguage.toUpperCase()}):
                    </span>
                    "{msg.originalText}"
                  </div>
                </div>
              ) : (
                <div>{msg.originalText}</div>
              )}
            </div>

            {/* Attachment preview if present */}
            {msg.hasAttachment && (
              <div className="mt-3 p-2.5 rounded-xl border border-slate-200 bg-white flex items-center justify-between text-xs max-w-sm">
                <div className="flex items-center gap-2 truncate">
                  <FileText className="w-4 h-4 text-rose-500 shrink-0" />
                  <span className="font-medium text-slate-700 truncate">
                    {msg.attachmentName || 'Academic_Document.pdf'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => alert(`Simulated download of ${msg.attachmentName || 'document'}`)}
                  className="text-slate-400 hover:text-blue-600 p-1 rounded hover:bg-slate-50 transition-colors"
                  title="Download simulated attachment"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Translation and delivery footer */}
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center gap-2">
                {msg.translations && (
                  <button
                    type="button"
                    onClick={() => toggleTranslation(msg.id)}
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-blue-600 hover:text-blue-800 font-semibold cursor-pointer"
                  >
                    <Languages className="w-3 h-3" />
                    {showTranslation ? 'Hide Translation' : `Translate to ${activeLanguageCode.toUpperCase()}`}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1 font-mono text-[10px] text-slate-400">
                <CheckCheck className="w-3.5 h-3.5 text-blue-500" />
                <span>Simulated Delivery</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
