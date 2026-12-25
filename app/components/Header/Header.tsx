import Link from 'next/link';

import './Header.scss';

export function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link href="/" className="header__brand">
          <span className="header__brand-icon" aria-hidden="true">
            מ
          </span>

          מדלן
        </Link>

        <span className="header__subtitle">
          כלים למשקיעים
        </span>
      </div>
    </header>
  );
}