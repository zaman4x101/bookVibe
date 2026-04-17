import { useBooks } from '../context/BookContext';

export default function Toast() {
  const { toast } = useBooks();
  if (!toast) return null;

  const icons = {
    success: 'fa-circle-check text-[#23BE0A]',
    warning: 'fa-triangle-exclamation text-yellow-400',
    info: 'fa-circle-info text-blue-400',
    error: 'fa-circle-xmark text-red-400',
  };

  return (
    <div className="toast-custom">
      <i className={`fa-solid ${icons[toast.type] || icons.info} text-lg`}></i>
      <span>{toast.message}</span>
    </div>
  );
}
