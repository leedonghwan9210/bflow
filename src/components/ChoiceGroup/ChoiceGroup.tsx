import styles from './ChoiceGroup.module.css';

export interface Choice<T> {
  value: T;
  label: string;
}

/** { 값: 이름 } 형태의 라벨 목록을 선택지 배열로 바꿉니다. */
export function toChoices<T extends string>(labels: Record<T, string>): Choice<T>[] {
  return (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }));
}

interface ChoiceGroupProps<T> {
  legend: string;
  choices: readonly Choice<T>[];
  value: T | null;
  /** 선택된 항목을 다시 누르면 null을 전달해 선택을 취소합니다. */
  onChange: (value: T | null) => void;
}

export function ChoiceGroup<T extends string | number | boolean>({
  legend,
  choices,
  value,
  onChange,
}: ChoiceGroupProps<T>) {
  return (
    <fieldset>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.choices}>
        {choices.map((choice) => {
          const isSelected = choice.value === value;
          return (
            <button
              key={String(choice.value)}
              type="button"
              className={styles.choice}
              aria-pressed={isSelected}
              onClick={() => onChange(isSelected ? null : choice.value)}
            >
              {choice.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
