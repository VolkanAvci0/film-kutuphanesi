const EmptyState = () => {
  return (
    <div className="text-center py-16 px-4 bg-brand-surface rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-brand-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-brand-text">Sonuç Bulunamadı</h3>
        <p className="mt-1 text-sm text-brand-text-secondary">
            Farklı bir arama veya filtreleme deneyin.
        </p>
    </div>
  );
};

export default EmptyState;
