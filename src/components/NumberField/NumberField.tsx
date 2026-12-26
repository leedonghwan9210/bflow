import { useId } from 'react';
import styles from './NumberField.module.css';

interface NumberFieldProps {
  label: string;
  unit: string;
  placeholder: string;
  value: number | null;
  hint?: string;
  onChange: (value: number | null) => void;
}

const MAX_DIGITS = 6;

function parseDigits(text: string): number | null {
  const digits = text.replaceAll(/\D/g, '').slice(0, MAX_DIGITS);
  return digits === '' ? null : Number(digits);
}

export function NumberField({ label, unit, placeholder, value, hint, onChange }: NumberFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;

  return (
    <div>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <div className={styles.control}>
        <input
          id={id}
          className={styles.input}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={placeholder}
          value={value?.toLocaleString('ko-KR') ?? ''}
          aria-describedby={hint ? hintId : undefined}
          onChange={(event) => onChange(parseDigits(event.target.value))}
        />
        <span className={styles.unit}>{unit}</span>
      </div>
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
    </div>
  );
}
