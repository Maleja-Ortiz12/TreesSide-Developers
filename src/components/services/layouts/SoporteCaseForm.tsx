'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { Building2, MessageCircle, Rocket, User } from 'lucide-react';
import styles from './SoporteLayout.module.css';

// odd/tasks/soporte-service.md S4: fields that compose the WhatsApp message. Nothing is stored or sent to the site.
const PROFILES = [
  { value: 'Personas', icon: User },
  { value: 'Emprendimientos', icon: Rocket },
  { value: 'Empresas', icon: Building2 },
] as const;

const FIELDS = [
  { key: 'equipo', label: 'Equipo o programa', line: 'Equipo o programa', placeholder: 'Ej. Portátil, computador de escritorio, antivirus, etc.' },
  { key: 'falla', label: 'Descripción de la falla', line: 'Descripción de la falla', placeholder: 'Cuéntanos qué ocurre, qué mensajes ves o qué no funciona.' },
  { key: 'desde', label: 'Desde cuándo ocurre', line: 'Desde cuándo ocurre', placeholder: 'Ej. Desde esta semana, hace algunos días, etc.' },
  { key: 'ubicacion', label: 'Ubicación, si requiere visita', line: 'Ubicación', placeholder: 'Ej. Oficina en Centro, local en Zona Norte, etc.' },
] as const;

type CaseDraft = Partial<Record<'perfil' | (typeof FIELDS)[number]['key'], string>>;

/**
 * Nothing completed: the existing cta.whatsapp text unchanged. Otherwise its sentences with `___` blanks are dropped
 * (the completed fields replace them) and one line per completed field follows; blank fields are omitted.
 */
export function composeCaseMessage(base: string, draft: CaseDraft) {
  const lines = [
    ['Tipo de cliente', draft.perfil],
    ...FIELDS.map(({ key, line }) => [line, draft[key]]),
  ].flatMap(([label, value]) => (value?.trim() ? [`${label}: ${value.trim()}`] : []));
  if (!lines.length) return base;
  const greeting = base.split(/(?<=[.!?])\s+/).filter(sentence => !sentence.includes('___')).join(' ');
  return `${greeting}\n\n${lines.join('\n')}`;
}

/**
 * `action` is the configured wa.me number (origin + path of whatsAppMessageUrl, computed by the server layout), so the
 * client bundle never pulls the site data. Without JavaScript the GET form sends only the hidden `text` (default message).
 */
export function SoporteCaseForm({ action, message, children }: { action: string; message: string; children: ReactNode }) {
  const [draft, setDraft] = useState<CaseDraft>({});
  const composed = composeCaseMessage(message, draft);
  const update = (key: keyof CaseDraft) => (event: { target: { value: string } }) => setDraft(current => ({ ...current, [key]: event.target.value }));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Same shape as whatsAppMessageUrl: percent-encoded `text` on the configured number, opened in a new tab.
    window.open(`${action}?text=${encodeURIComponent(composed)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className={styles.caseGrid}>
      <div>
        {children}
        {/* Outside the form: the chips only feed the composed message and are never submitted by name. */}
        <fieldset className={styles.profiles}>
          <legend className={styles.srOnly}>Tipo de cliente</legend>
          {PROFILES.map(({ value, icon: Icon }) => (
            <label key={value} className={styles.chip}>
              <input type="radio" name="soporte-perfil" value={value} onChange={update('perfil')} />
              <Icon size={16} aria-hidden="true" />
              {value}
            </label>
          ))}
        </fieldset>
      </div>
      <form className={styles.caseForm} action={action} method="get" target="_blank" rel="noopener noreferrer" onSubmit={submit}>
        <div className={styles.fields}>
          {FIELDS.map(({ key, label, placeholder }) => (
            <div key={key} className={styles.field}>
              <label htmlFor={`soporte-${key}`}>{label}</label>
              <input id={`soporte-${key}`} type="text" placeholder={placeholder} autoComplete="off" onChange={update(key)} />
            </div>
          ))}
        </div>
        <input type="hidden" name="text" value={composed} />
        <button type="submit" className={styles.send}>
          <MessageCircle size={20} aria-hidden="true" />
          Enviar mi caso por WhatsApp
        </button>
      </form>
    </div>
  );
}
