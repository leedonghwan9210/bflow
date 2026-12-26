import { useLocalStorage } from './useLocalStorage';

export function useSavedPolicies() {
  const [savedIds, setSavedIds] = useLocalStorage<string[]>('youth-policy:saved', []);

  const toggleSaved = (policyId: string) => {
    setSavedIds((ids) =>
      ids.includes(policyId) ? ids.filter((id) => id !== policyId) : [...ids, policyId],
    );
  };

  return { savedIds, toggleSaved };
}
