import styles from './Header.module.css';

export type View = 'policies' | 'economy';

const VIEW_LABELS: Record<View, string> = {
  policies: '정책 찾기',
  economy: '경제 노트',
};

const VIEWS = Object.keys(VIEW_LABELS) as View[];

interface HeaderProps {
  view: View;
  onViewChange: (view: View) => void;
}

export function Header({ view, onViewChange }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <p className={styles.brand}>청년정책 찾기</p>
        <nav className={styles.nav} aria-label="주요 메뉴">
          {VIEWS.map((item) => (
            <button
              key={item}
              type="button"
              className={styles.tab}
              aria-current={item === view ? 'page' : undefined}
              onClick={() => onViewChange(item)}
            >
              {VIEW_LABELS[item]}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
