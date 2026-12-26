import { ECONOMY_NOTES } from '../../data/economyNotes';
import { POLICIES } from '../../data/policies';
import styles from './EconomyNotes.module.css';

interface EconomyNotesProps {
  onSelectPolicy: (policyTitle: string) => void;
}

export function EconomyNotes({ onSelectPolicy }: EconomyNotesProps) {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>정책을 읽는 데 필요한 경제 용어</h1>
      <p className={styles.intro}>공고문에 자주 나오는 말을 실제 금액으로 풀었습니다.</p>

      {ECONOMY_NOTES.map((note) => (
        <article key={note.id} className={styles.note}>
          <p className={styles.term}>
            <span>{note.term}</span>
          </p>
          <div>
            <h2 className={styles.question}>{note.question}</h2>
            <p>{note.explanation}</p>
            <p className={styles.example}>{note.example}</p>
            <div className={styles.related}>
              <span>관련 정책</span>
              {POLICIES.filter(({ id }) => note.relatedPolicyIds.includes(id)).map((policy) => (
                <button key={policy.id} type="button" onClick={() => onSelectPolicy(policy.title)}>
                  {policy.title}
                </button>
              ))}
            </div>
          </div>
        </article>
      ))}
    </main>
  );
}
