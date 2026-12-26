import { useEffect, useState } from 'react';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? fallback : (JSON.parse(saved) as T);
  } catch {
    // 저장소를 쓸 수 없거나 값이 깨졌다면 기본값으로 시작합니다.
    return fallback;
  }
}

/** useState와 같지만 값을 브라우저에 저장해 다음 방문 때 복원합니다. */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => readStorage(key, initialValue));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // 저장에 실패해도 현재 화면에서는 계속 사용할 수 있습니다.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
