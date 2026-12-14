import { FaPaperPlane } from 'react-icons/fa';

interface ButtonSubmitProps {
  isSubmitting?: boolean;
}

export const ButtonSubmit = ({ isSubmitting = false }: ButtonSubmitProps) => {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-ink px-6 py-3 text-sm font-medium text-white hover:bg-cobalt disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
    >
      <span>{isSubmitting ? 'Enviando...' : 'Enviar mensaje'}</span>
      <FaPaperPlane className="text-xs opacity-80" aria-hidden="true" />
    </button>
  );
};
