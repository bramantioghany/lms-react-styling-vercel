import Button from "./Button";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="mx-auto my-8 max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center">
      <p className="font-medium text-red-700">{message || "Terjadi kesalahan."}</p>
      {onRetry && (
        <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>
          Coba lagi
        </Button>
      )}
    </div>
  );
}