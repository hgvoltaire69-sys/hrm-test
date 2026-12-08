import { ArrowLeft, GraduationCap } from 'lucide-react';
import { AppView } from '../types/reviewer';

interface HeaderProps {
  activeView: AppView;
  subtitle?: string;
  onBackHome: () => void;
}

export function Header({ activeView, subtitle, onBackHome }: HeaderProps) {
  if (activeView === 'home') {
    return null;
  }

  return (
    <header className="app-header">
      <div className="header-inner">
        <button type="button" className="btn btn-ghost btn-sm" onClick={onBackHome}>
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <div className="brand" style={{ gap: 8 }}>
          <div className="brand-mark" aria-hidden="true" style={{ width: 30, height: 30 }}>
            <GraduationCap size={16} />
          </div>
          <div style={{ textAlign: 'left' }}>
            <span className="brand-title" style={{ fontSize: '1rem' }}>
              HRM Review
            </span>
            {subtitle && <span className="brand-sub">{subtitle}</span>}
          </div>
        </div>

        <div style={{ width: 68 }} aria-hidden="true" />
      </div>
    </header>
  );
}
