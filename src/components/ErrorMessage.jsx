const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded-lg relative text-center" role="alert">
      <strong className="font-bold block mb-2">Bir Hata Oluştu!</strong>
      <span className="block sm:inline">{message}</span>
      <div className="mt-4">
        <button
          onClick={onRetry}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition"
        >
          Tekrar Dene
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;
