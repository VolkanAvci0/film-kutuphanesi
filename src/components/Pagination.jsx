import { ACTIONS } from '../lib/constants.js';

const PaginationButton = ({ onClick, disabled, children }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className="px-4 py-2 mx-1 rounded-lg bg-brand-primary text-white font-semibold transition disabled:bg-gray-600 disabled:cursor-not-allowed hover:enabled:bg-blue-700"
    >
        {children}
    </button>
);

const Pagination = ({ currentPage, totalItems, itemsPerPage, dispatch }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) {
    return null;
  }
  
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
        dispatch({ type: ACTIONS.SET_PAGE, payload: newPage });
    }
  }

  return (
    <div className="flex justify-center items-center mt-8">
      <PaginationButton onClick={() => handlePageChange(1)} disabled={currentPage === 1}>
        İlk
      </PaginationButton>
      <PaginationButton onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
        Geri
      </PaginationButton>
      
      <span className="px-4 py-2 font-semibold text-brand-text-secondary">
        Sayfa {currentPage} / {totalPages}
      </span>
      
      <PaginationButton onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
        İleri
      </PaginationButton>
      <PaginationButton onClick={() => handlePageChange(totalPages)} disabled={currentPage === totalPages}>
        Son
      </PaginationButton>
    </div>
  );
};

export default Pagination;
