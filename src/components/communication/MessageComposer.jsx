import React, { useState } from 'react';
import { Button } from '../ui/Button';
import {
  Send,
  Paperclip,
  Languages,
  Sparkles,
  X,
  FileCheck,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { useLanguage } from '../../context/LanguageContext';
import { detectLanguage, generateAllTranslations } from '../../lib/translationService';

export function MessageComposer({ onSendMessage, defaultText = '' }) {
  const [text, setText] = useState(defaultText);
  const [isTranslating, setIsTranslating] = useState(false);
  const [selectedAttachment, setSelectedAttachment] = useState(null);
  const { currentRole } = useRole();
  const { currentLanguage, t } = useLanguage();

  const detectedLangCode = detectLanguage(text) || currentLanguage.code;

  const quickPrompts = [
    'Confirm attendance for tri-party meeting',
    'Inquire about assignment extension',
    'Submit medical leave slip',
    'Request course syllabus clarification',
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed && !selectedAttachment) return;

    setIsTranslating(true);
    const sourceLang = detectLanguage(trimmed) || currentLanguage.code;

    // Pre-generate translations across all supported languages
    let preTranslations = {};
    try {
      preTranslations = await generateAllTranslations(trimmed, sourceLang);
    } catch (err) {
      console.warn('[MessageComposer] Translation pre-generation fallback:', err);
      preTranslations = { [sourceLang]: trimmed };
    }

    const newMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentRole?.user?.id || 'usr-active',
      senderName: currentRole?.name || 'Active Member',
      senderRole: (currentRole?.label || 'Member').split('/')[0].trim(),
      timestamp: 'Just now',
      createdAt: new Date().toISOString(),
      originalLanguage: sourceLang,
      originalText: trimmed,
      translations: preTranslations,
      hasAttachment: !!selectedAttachment,
      attachmentName: selectedAttachment ? selectedAttachment.name : undefined,
    };

    onSendMessage(newMessage);
    setText('');
    setSelectedAttachment(null);
    setIsTranslating(false);
  };

  const handleSimulateAttachment = () => {
    setSelectedAttachment({
      name: 'Academic_Verification_Doc.pdf',
      size: '1.2 MB',
    });
  };

  return (
    <div className="p-3 bg-white border-t border-slate-200">
      {/* Quick Prompts */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-2 no-scrollbar">
        <span className="text-[10px] font-mono text-slate-400 uppercase font-semibold shrink-0 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-blue-500" /> {t('Prompts:')}
        </span>
        {quickPrompts.map((prompt, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setText(prompt)}
            className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 shrink-0 transition-colors cursor-pointer"
          >
            {t(prompt)}
          </button>
        ))}
      </div>

      {/* Attachment badge preview */}
      {selectedAttachment && (
        <div className="mb-2 p-2 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-between text-xs text-blue-900">
          <div className="flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-blue-600" />
            <span className="font-medium">{selectedAttachment.name}</span>
            <span className="text-[10px] text-blue-500 font-mono">
              ({selectedAttachment.size})
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedAttachment(null)}
            className="text-blue-500 hover:text-blue-800 p-0.5"
            aria-label="Remove attachment"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Composer Box */}
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="relative">
          <textarea
            rows={2}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder={`Type a message as ${currentRole?.name || 'User'} (${currentRole?.label || 'Member'})... Press Enter to send.`}
            className="w-full text-xs p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 text-slate-900 placeholder:text-slate-400 transition-all resize-none"
          />
        </div>

        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSimulateAttachment}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors flex items-center gap-1 text-xs cursor-pointer"
              title="Attach document simulator"
            >
              <Paperclip className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[11px]">{t('Attach')}</span>
            </button>

            <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              <Languages className="w-3 h-3 text-blue-500" />
              {t('Source Lang:')} <strong className="uppercase">{detectedLangCode}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-400 hidden md:inline">
              {t('Stored for 1 week • Shared with 4 members')}
            </span>
            <Button
              type="submit"
              variant="accent"
              size="sm"
              icon={Send}
              iconPosition="right"
              loading={isTranslating}
              disabled={(!text.trim() && !selectedAttachment) || isTranslating}
            >
              {isTranslating ? t('Translating...') : t('Send Message')}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
