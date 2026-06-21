import { useState, type ReactNode } from 'react';
import DialogComponent from './dialog';

interface LandingPageCardProps {
    label: string;
    icon: ReactNode;
    iconBg?: string;
    title: string;
    description: string;
    onClick?: () => void;
    disabled?: boolean;
    dialogTitle: React.ReactNode,
    dialogContent: React.ReactNode
}

export default function LandingPageCard({
    label,
    icon,
    iconBg = 'bg-parchment',
    title,
    description,
    onClick,
    disabled = false,
    dialogTitle,
    dialogContent

}: LandingPageCardProps) {
    const [open, setOpen] = useState<boolean>(false)
    return (
        <div
            onClick={!disabled ? () => { onClick?.(); setOpen(true); } : undefined}
            className={`group border-2 border-ink/80 rounded-2xl p-1.5 bg-parchment-light shadow-card w-full transition-opacity ${disabled ? 'opacity-50' : 'cursor-pointer'}`}
        >
            <div className="border border-dashed border-ink/30 rounded-xl p-4 flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl shrink-0 flex items-center justify-center ${iconBg}`}>
                    {icon}
                </div>

                <div className="flex-1 min-w-0">
                    <p className="text-xs tracking-widest text-ink-soft uppercase mb-0.5">{label}</p>
                    <h2 className="font-handwritten italic text-2xl text-ink leading-tight">{title}</h2>
                    <p className="text-sm text-ink-soft mt-1">{description}</p>
                </div>

                <button
                    disabled={disabled}
                    className={`w-10 h-10 rounded-full border-2 border-ink shrink-0 flex items-center justify-center transition-colors pointer-events-none ${disabled ? '' : 'group-hover:bg-ink group-hover:text-parchment'}`}
                >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                </button>
            </div>
            <span onClick={e => e.stopPropagation()}>
                <DialogComponent open={open} onOpenChange={setOpen} dialogContent={dialogContent} dialogTitle={dialogTitle} />
            </span>
        </div>
    );
}
