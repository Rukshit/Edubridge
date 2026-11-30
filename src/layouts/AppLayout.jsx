import React, { useState, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/navigation/Sidebar';
import { Header } from '../components/navigation/Header';
import { DemoNoticeBanner } from '../components/ui/DemoNotice';
import { useLanguage } from '../context/LanguageContext';

export function AppLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const { currentLanguage, t } = useLanguage();
  const mainRef = useRef(null);

  // Universal text translation watcher for full page coverage
  useEffect(() => {
    if (!mainRef.current) return;

    const translateSubtree = (root) => {
      if (!root) return;
      const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: (node) => {
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            const tag = parent.tagName.toLowerCase();
            if (['script', 'style', 'code', 'pre', 'input', 'textarea'].includes(tag)) {
              return NodeFilter.FILTER_REJECT;
            }
            if (!node.nodeValue || !node.nodeValue.trim()) {
              return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_ACCEPT;
          },
        }
      );

      let textNode;
      while ((textNode = walker.nextNode())) {
        if (!textNode.__origText) {
          textNode.__origText = textNode.nodeValue;
        }

        const raw = textNode.__origText;
        const trimmed = raw.trim();

        if (currentLanguage.code === 'en') {
          // Restore original English text
          if (textNode.nodeValue !== raw) {
            textNode.nodeValue = raw;
          }
        } else {
          // Translate to selected language
          const translated = t(trimmed);
          if (translated && translated !== trimmed) {
            const leading = raw.match(/^\s*/)[0];
            const trailing = raw.match(/\s*$/)[0];
            textNode.nodeValue = leading + translated + trailing;
          }
        }
      }
    };

    translateSubtree(mainRef.current);
    const timer1 = setTimeout(() => translateSubtree(mainRef.current), 50);
    const timer2 = setTimeout(() => translateSubtree(mainRef.current), 250);

    // Observe DOM changes (dynamic routes, tabs, modals) to translate freshly mounted content
    const observer = new MutationObserver(() => {
      translateSubtree(mainRef.current);
    });

    try {
      observer.observe(mainRef.current, {
        childList: true,
        subtree: true,
        characterData: false,
      });
    } catch (_) {}

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      observer.disconnect();
    };
  }, [location.pathname, currentLanguage.code, t]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased">
      {/* Demo notice persistent top banner */}
      <DemoNoticeBanner />

      <div className="flex-1 flex w-full">
        {/* Responsive Sidebar */}
        <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

        {/* Content area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
          <Header setIsMobileOpen={setIsMobileOpen} />

          <main ref={mainRef} className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            <Outlet key={location.pathname} />
          </main>
        </div>
      </div>
    </div>
  );
}
