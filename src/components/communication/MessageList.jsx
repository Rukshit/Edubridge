import React, { useState, useEffect } from 'react';
import { Badge } from '../ui/Badge';
import {
  Globe,
  Languages,
  FileText,
  Download,
  CheckCheck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translateText } from '../../lib/translationService';
import { updateRoomMessageTranslation } from '../../lib/communicationStore';

export function MessageList({ messages = [], activeLanguageCode = 'en', studentId = 'std-101' }) {
  const { t, currentLanguage } = useLanguage();
  const targetLang = activeLanguageCode || currentLanguage?.code || 'en';

  // Track manual toggle state for each message: true = show translation, false = show original
  const [translatedState, setTranslatedState] = useState({});
  const [dynamicTranslations, setDynamicTranslations] = useState({});

  // Dynamic on-the-fly translation effect if a message lacks targetLang translation
  useEffect(() => {
    messages.forEach(async (msg) => {
      const isOriginal = msg.originalLanguage === targetLang;
      if (isOriginal) return;

      const hasPrecomputed = msg.translations && msg.translations[targetLang];
      if (hasPrecomputed) return;

      // Check if already in progress or completed locally
      const key = `${msg.id}_${targetLang}`;
      if (dynamicTranslations[key]) return;

      try {
        const trans = await translateText(msg.originalText, msg.originalLanguage, targetLang);
        if (trans && trans !== msg.originalText) {
          setDynamicTranslations((prev) => ({ ...prev, [key]: trans }));
          updateRoomMessageTranslation(studentId, msg.id, targetLang, trans);
        }
      } catch (e) {
        console.warn('[MessageList] Dynamic translation failed for', msg.id, e);
      }
    });
  }, [messages, targetLang, studentId]);

  const toggleTranslation = async (msg) => {
    const isOriginal = msg.originalLanguage === targetLang;
    if (isOriginal) return;

    const dynKey = `${msg.id}_${targetLang}`;
    const hasTrans = (msg.translations && msg.translations[targetLang]) || dynamicTranslations[dynKey];

    const currentState =
      translatedState[msg.id] !== undefined
        ? translatedState[msg.id]
        : (!isOriginal && !!hasTrans);

    const newState = !currentState;
    setTranslatedState((prev) => ({ ...prev, [msg.id]: newState }));

    // If enabling translation and not yet translated, perform instant fetch
    if (newState && !hasTrans) {
      try {
        const trans = await translateText(msg.originalText, msg.originalLanguage, targetLang);
        if (trans && trans !== msg.originalText) {
          setDynamicTranslations((prev) => ({ ...prev, [dynKey]: trans }));
          updateRoomMessageTranslation(studentId, msg.id, targetLang, trans);
        }
      } catch (e) {
        console.warn('[MessageList] On-demand translation failed for', msg.id, e);
      }
    }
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
        const isOriginalLanguage = msg.originalLanguage === targetLang;
        const dynKey = `${msg.id}_${targetLang}`;

        const translatedText =
          (msg.translations && msg.translations[targetLang]) ||
          dynamicTranslations[dynKey] ||
          null;

        // Default: show translation if language is different and translation is available
        const showTranslation =
          translatedState[msg.id] !== undefined
            ? translatedState[msg.id]
            : (!isOriginalLanguage && !!translatedText);

        const displayedContent =
          showTranslation && translatedText ? translatedText : msg.originalText;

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
                  {String(msg.senderName || 'User')
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <span className="text-xs font-bold text-slate-900 font-heading">
                  {msg.senderName}
                </span>
                <Badge variant={getRoleBadgeVariant(msg.senderRole)} size="sm">
                  {t(msg.senderRole)}
                </Badge>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono">
                <span>{msg.timestamp || 'Just now'}</span>
                <span className="flex items-center gap-1 bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded text-[10px]">
                  <Globe className="w-3 h-3 text-slate-400" />
                  Lang: {(msg.originalLanguage || 'EN').toUpperCase()}
                </span>
              </div>
            </div>

            {/* Message Body */}
            <div className="text-xs text-slate-800 leading-relaxed font-sans whitespace-pre-wrap">
              {displayedContent}
            </div>

            {/* If translation is shown and differs from original text, display original quote */}
            {showTranslation && translatedText && translatedText !== msg.originalText && (
              <div className="mt-2 p-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600 italic">
                <span className="font-semibold not-italic text-slate-700 block text-[10px] uppercase font-mono mb-0.5">
                  {t('Original Text')} ({(msg.originalLanguage || 'EN').toUpperCase()}):
                </span>
                "{msg.originalText}"
              </div>
            )}

            {/* Translated Note & Toggle */}
            {!isOriginalLanguage && (
              <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap text-[11px]">
                <div className="flex items-center gap-1.5 text-blue-700 font-mono text-[10px]">
                  <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                  <span>
                    {showTranslation && translatedText
                      ? `${t('Translated to')} ${targetLang.toUpperCase()}`
                      : `${t('Original')} (${(msg.originalLanguage || 'EN').toUpperCase()})`}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleTranslation(msg)}
                  className="font-semibold text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Languages className="w-3 h-3" />
                  {showTranslation && translatedText
                    ? t('Show Original')
                    : `${t('Translate to')} ${targetLang.toUpperCase()}`}
                </button>
              </div>
            )}

            {/* Attachment preview if present */}
            {msg.hasAttachment && (
              <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 truncate">
                  <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-slate-800 truncate">
                    {msg.attachmentName || 'Academic_Milestone_Report.pdf'}
                  </span>
                </div>
                <button
                  type="button"
                  className="p-1 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors"
                  title="Download File"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Footer read receipt */}
            <div className="mt-2 flex items-center justify-end gap-1 text-[10px] text-slate-400 font-mono">
              <CheckCheck className="w-3 h-3 text-blue-500" />
              <span>{t('Visible to All 4 Members')} • 1 Week Retention</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
