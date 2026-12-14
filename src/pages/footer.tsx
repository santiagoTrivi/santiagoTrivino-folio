export const Footer = () => {
  return (
    <footer className="border-t border-hairline bg-surface py-8">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted">
        <p>&copy; {new Date().getFullYear()} Santiago Triviño. Todos los derechos reservados.</p>
        <p className="font-mono">React · TypeScript · Tailwind CSS</p>
      </div>
    </footer>
  );
};
