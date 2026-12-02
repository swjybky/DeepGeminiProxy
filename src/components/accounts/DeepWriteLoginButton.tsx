import { useTranslation } from 'react-i18next';
import { isTauri } from '../../utils/env';
import { cn } from '../../utils/cn';

interface DeepWriteLoginButtonProps {
    active: boolean;
    disabled: boolean;
    switching: boolean;
    onLogin: () => void;
}

export default function DeepWriteLoginButton({ active, disabled, switching, onLogin }: DeepWriteLoginButtonProps) {
    const { t } = useTranslation();
    if (!isTauri()) return null;

    const label = t('accounts.deepwrite_login');
    const title = disabled ? t('accounts.disabled_tooltip')
        : switching ? t('common.loading')
        : t(active ? 'accounts.deepwrite_login_current' : 'accounts.deepwrite_login_hint');

    return (
        <button
            type="button"
            aria-label={label}
            aria-pressed={active}
            title={title}
            disabled={disabled || switching}
            onClick={(event) => { event.stopPropagation(); onLogin(); }}
            className={cn(
                'p-1.5 rounded-lg transition-all disabled:cursor-not-allowed disabled:opacity-50',
                active
                    ? 'text-emerald-700 bg-emerald-100 dark:text-emerald-300 dark:bg-emerald-900/50'
                    : 'text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30'
            )}
        >
            <span aria-hidden="true" className={cn('grid h-3.5 w-3.5 place-items-center text-xs font-bold leading-none', switching && 'animate-pulse')}>D</span>
        </button>
    );
}
