import { useState, useRef } from 'react';
import { ButtonSubmit, HeadingText } from '@/components';
import { Email, sendEmail } from '@/email';
import { personalInfo } from '@/shared';
import toast, { Toaster } from 'react-hot-toast';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';

export const Contact = () => {
  const [state, setState] = useState<Email>({
    message: '',
    from_email: '',
  });
  const [errors, setErrors] = useState<{ from_email?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (name: keyof Email, value: string): string | undefined => {
    const trimmed = value.trim();
    if (name === 'from_email') {
      if (!trimmed) return 'Ingresa tu correo electrónico.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Ingresa un correo electrónico válido.';
      }
    }
    if (name === 'message') {
      if (!trimmed) return 'Escribe un mensaje antes de enviar.';
      if (trimmed.length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
    }
    return undefined;
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const fieldName = name as keyof Email;
    setState((prev) => ({ ...prev, [fieldName]: value }));

    if (errors[fieldName]) {
      const nextError = validateField(fieldName, value);
      if (!nextError) {
        setErrors((prev) => ({ ...prev, [fieldName]: undefined }));
      }
    }
  };

  const handleBlur = (
    event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const fieldName = name as keyof Email;
    if (value.length > 0) {
      const fieldError = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: fieldError }));
    }
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const emailError = validateField('from_email', state.from_email);
    const messageError = validateField('message', state.message);

    if (emailError || messageError) {
      setErrors({ from_email: emailError, message: messageError });
      if (emailError) {
        emailRef.current?.focus();
      } else if (messageError) {
        messageRef.current?.focus();
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const { error } = await sendEmail(state);
      if (error) {
        toast.error('No se pudo enviar el mensaje. Intenta nuevamente.');
        return;
      }
      toast.success('Mensaje enviado correctamente.');
      setState({ from_email: '', message: '' });
      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-hairline bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <HeadingText subtitle="Disponible para roles remotos en LATAM como Cloud Infrastructure & Platform Engineer o DevOps Engineer.">
          Contacto
        </HeadingText>

        <Toaster position="bottom-right" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <p className="text-base leading-relaxed text-muted">
              Puedes escribirme directamente por correo, teléfono o conectar conmigo a través de LinkedIn y GitHub.
            </p>

            <div className="space-y-3 border-t border-hairline pt-5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 text-sm font-medium text-ink hover:text-cobalt transition-colors"
              >
                <Mail size={16} className="text-muted shrink-0" aria-hidden="true" />
                <span>{personalInfo.email}</span>
              </a>

              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-sm font-medium text-ink hover:text-cobalt transition-colors"
              >
                <Phone size={16} className="text-muted shrink-0" aria-hidden="true" />
                <span>{personalInfo.phone}</span>
              </a>

              <a
                href={personalInfo.networkLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cobalt hover:underline pt-1"
              >
                <span>Conectar en LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={onSubmit}
              className="border border-hairline bg-surface p-6 sm:p-8 rounded-sm flex flex-col gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-sm font-medium text-ink"
                >
                  Correo electrónico <span aria-hidden="true" className="text-cobalt">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  type="email"
                  name="from_email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  maxLength={500}
                  placeholder="tu@correo.com"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={state.from_email}
                  aria-invalid={Boolean(errors.from_email)}
                  aria-describedby={errors.from_email ? 'contact-email-error' : undefined}
                  className="min-h-[48px] w-full rounded-sm border border-hairline bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-muted/60 focus:border-cobalt focus:bg-surface transition-colors"
                />
                {errors.from_email && (
                  <p id="contact-email-error" role="alert" className="text-xs text-red-700">
                    {errors.from_email}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-ink"
                >
                  Mensaje <span aria-hidden="true" className="text-cobalt">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  required
                  maxLength={500}
                  rows={5}
                  placeholder="Cuéntame sobre el proyecto, vacante o consulta..."
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={state.message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full rounded-sm border border-hairline bg-paper p-3.5 text-base text-ink placeholder:text-muted/60 focus:border-cobalt focus:bg-surface transition-colors"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="text-xs text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-1">
                <ButtonSubmit isSubmitting={isSubmitting} />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
