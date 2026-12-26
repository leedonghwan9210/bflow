import type { ConditionCheck, ConditionState } from '../../types/search';
import styles from './ConditionList.module.css';

const STATE_LABELS: Record<ConditionState, string> = {
  met: '충족',
  unmet: '불일치',
  unknown: '확인 필요',
};

interface ConditionListProps {
  checks: readonly ConditionCheck[];
}

export function ConditionList({ checks }: ConditionListProps) {
  if (checks.length === 0) {
    return <p className={styles.empty}>나이나 소득으로 미리 비교할 조건이 없습니다.</p>;
  }

  return (
    <ul className={styles.list}>
      {checks.map(({ label, requirement, state }) => (
        <li key={label} className={styles.item} data-state={state}>
          <span className={styles.label}>{label}</span>
          <span className={styles.requirement}>
            <span className={styles.text}>{requirement}</span>
          </span>
          <span className={styles.state}>{STATE_LABELS[state]}</span>
        </li>
      ))}
    </ul>
  );
}
