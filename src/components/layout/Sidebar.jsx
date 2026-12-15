import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import InstallAppButton from '../InstallAppButton';
import { Store, LogOut, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import { NAV_GROUPS, findActiveItem } from '../../config/navigation';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { STORE_URL } from '../../config/site';

/**
 * Sidebar: generated from config/navigation.js.
 *  - collapsed: icon-only rail (desktop)
 *  - mobile:    rendered inside the drawer, shows a close button instead of the collapse toggle
 */
export default function Sidebar({ collapsed = false, mobile = false, onToggle, onNavigate, onLogout }) {
  const { pathname } = useLocation();
  const { t, lang, isRTL } = useLanguage();
  const { user } = useAuth();
  const active = findActiveItem(pathname);
  const rail = collapsed && !mobile;

  const CollapseIcon = isRTL ? PanelLeftOpen : PanelLeftClose;
  const ExpandIcon = isRTL ? PanelLeftClose : PanelLeftOpen;

  return (
    <div className="flex flex-col h-full bg-surface text-ink select-none rounded-[24px] border border-line shadow-card overflow-hidden">
      {/* Brand */}
      <div className={`h-16 shrink-0 flex items-center border-b border-line ${rail ? 'justify-center px-2' : 'justify-between ps-5 pe-3'}`}>
        <Link to="/" onClick={onNavigate} className="flex items-center min-w-0" aria-label="M20 Dashboard">
          {rail ? (
            <span className="w-9 h-9 rounded-control bg-accent text-white font-bold text-sm flex items-center justify-center">M</span>
          ) : (
            <img
              src="/img/m20-logo.png"
              alt="M20"
              className="h-8 w-auto object-contain"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/img/m20-logo-emerald.png';
              }}
            />
          )}
        </Link>
        {mobile ? (
          <button type="button" onClick={onNavigate} className="w-9 h-9 flex items-center justify-center rounded-control text-ink-2 hover:bg-brand-50 hover:text-brand-700 cursor-pointer" aria-label="Close menu">
            <X size={18} />
          </button>
        ) : (
          !rail && (
            <button type="button" onClick={onToggle} className="w-9 h-9 flex items-center justify-center rounded-control text-ink-3 hover:bg-brand-50 hover:text-brand-700 cursor-pointer" aria-label="Collapse sidebar">
              <CollapseIcon size={18} />
            </button>
          )
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5" aria-label="Main">
        {NAV_GROUPS.map((group) => (
          <div key={group.id}>
            {rail ? (
              <div className="mx-3 mb-2 h-px bg-line" />
            ) : (
              <p className="px-3 mb-1.5 text-[11px] font-medium text-ink-3">
                {group.label[lang] || group.label.en}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = active?.path === item.path;
                const label = t(item.key, item.fallback);
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={onNavigate}
                      title={rail ? label : undefined}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative flex items-center h-11 rounded-[14px] text-sm transition-colors duration-150 ${
                        rail ? 'justify-center' : 'gap-3 px-2.5'
                      } ${
                        isActive
                          ? 'bg-canvas text-ink font-semibold'
                          : 'text-ink-2 hover:bg-canvas hover:text-ink'
                      }`}
                    >
                      <span className={`w-8 h-8 shrink-0 rounded-[10px] flex items-center justify-center ${isActive ? 'bg-accent text-white' : 'text-ink-2'}`}>
                        <Icon size={17} strokeWidth={1.8} />
                      </span>
                      {!rail && <span className="truncate">{label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {!rail && (
        <div className="px-3 pb-2 empty:hidden"><InstallAppButton className="w-full !bg-canvas !text-ink !border-line hover:!bg-brand-50" /></div>
      )}

      {/* Footer */}
      <div className="shrink-0 border-t border-line p-3 space-y-2">
        {rail && (
          <button type="button" onClick={onToggle} className="w-full h-10 flex items-center justify-center rounded-control text-ink-3 hover:bg-brand-50 hover:text-brand-700 cursor-pointer" aria-label="Expand sidebar">
            <ExpandIcon size={18} />
          </button>
        )}
        <a
          href={STORE_URL}
          target="_blank"
          rel="noreferrer"
          title={rail ? t('nav.previewStore', 'Preview M20 Store') : undefined}
          className={`flex items-center h-10 rounded-control border border-line text-sm text-ink-2 hover:bg-brand-50 hover:text-brand-700 transition-colors ${rail ? 'justify-center' : 'gap-2.5 px-3'}`}
        >
          <Store size={17} strokeWidth={1.7} className="shrink-0" />
          {!rail && <span className="truncate">{t('nav.previewStore', 'Preview M20 Store')}</span>}
        </a>

        <div className={`flex items-center ${rail ? 'flex-col gap-2' : 'justify-between gap-2'} pt-1`}>
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 shrink-0 rounded-full bg-accent-50 text-accent font-bold text-sm flex items-center justify-center">
              {user?.name ? user.name[0].toUpperCase() : 'M'}
            </span>
            {!rail && (
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{user?.name || t('nav.administrator', 'Administrator')}</p>
                <p className="text-xs text-ink-3 truncate">{user?.phone || t('nav.adminBadge', 'Admin')}</p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onLogout}
            title={t('nav.logout', 'Logout')}
            aria-label={t('nav.logout', 'Logout')}
            className="w-9 h-9 shrink-0 flex items-center justify-center rounded-control text-ink-3 hover:bg-danger-50 hover:text-danger transition-colors cursor-pointer"
          >
            <LogOut size={17} strokeWidth={1.7} />
          </button>
        </div>
      </div>
    </div>
  );
}
