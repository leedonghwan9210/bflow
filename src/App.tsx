import { useState } from 'react';
import { EconomyNotes } from './components/EconomyNotes/EconomyNotes';
import { Header, type View } from './components/Header/Header';
import { PolicyFinder } from './components/PolicyFinder/PolicyFinder';
import { DEFAULT_FILTERS, type PolicyFilters } from './types/search';

export function App() {
  const [view, setView] = useState<View>('policies');
  const [filters, setFilters] = useState<PolicyFilters>(DEFAULT_FILTERS);

  const showPolicy = (policyTitle: string) => {
    setFilters({ ...DEFAULT_FILTERS, keyword: policyTitle });
    setView('policies');
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <Header view={view} onViewChange={setView} />
      {view === 'policies' ? (
        <PolicyFinder filters={filters} onFiltersChange={setFilters} />
      ) : (
        <EconomyNotes onSelectPolicy={showPolicy} />
      )}
    </>
  );
}
