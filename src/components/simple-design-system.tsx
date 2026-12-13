import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';

type CommonProps = {
  children: ReactNode;
  className?: string;
};

export function Heading({ children, className = '', level = 1 }: CommonProps & { level?: 1 | 2 | 3 }) {
  const Tag = `h${level}` as const;
  return <Tag className={`sds-heading sds-heading-${level} ${className}`}>{children}</Tag>;
}

export function Text({
  children,
  className = '',
  size = 'medium',
  tone = 'default',
}: CommonProps & { size?: 'small' | 'medium'; tone?: 'default' | 'subtle' | 'danger' | 'success' }) {
  return <p className={`sds-text sds-text-${size} sds-text-${tone} ${className}`}>{children}</p>;
}

export function Button({
  children,
  variant = 'primary',
  iconOnly = false,
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'link';
  iconOnly?: boolean;
}) {
  return (
    <button
      className={`sds-button sds-button-${variant} ${iconOnly ? 'sds-button-icon' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({ label, className = '', ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={`sds-field ${className}`}>
      <span className="sds-label">{label}</span>
      <input className="sds-input" {...props} />
    </label>
  );
}

export function Textarea({
  label,
  className = '',
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className={`sds-field ${className}`}>
      <span className="sds-label">{label}</span>
      <textarea className="sds-input sds-textarea" {...props} />
    </label>
  );
}

export function Radio({
  label,
  checked,
  onChange,
  name,
}: {
  label: string;
  checked: boolean;
  onChange?: () => void;
  name: string;
}) {
  return (
    <label className={`sds-radio-row ${checked ? 'sds-radio-row-selected' : ''}`}>
      <input className="sds-radio-native" type="radio" name={name} checked={checked} onChange={onChange} />
      <span className="sds-radio-mark" aria-hidden="true" />
      <span className="sds-radio-label">{label}</span>
    </label>
  );
}

export function Card({
  children,
  className = '',
  state = 'default',
}: CommonProps & { state?: 'default' | 'error' }) {
  return <section className={`sds-card sds-card-${state} ${className}`}>{children}</section>;
}

export function Notification({
  children,
  variant,
}: CommonProps & { variant: 'success' | 'danger' }) {
  return (
    <div className={`sds-notification sds-notification-${variant}`} role={variant === 'danger' ? 'alert' : 'status'}>
      <Icon name={variant === 'success' ? 'check-circle' : 'alert-circle'} size="small" />
      <Text size="small">{children}</Text>
    </div>
  );
}

export function Tag({ children }: CommonProps) {
  return <span className="sds-tag">{children}</span>;
}

export function Icon({
  name,
  size = 'medium',
}: {
  name: 'arrow-left' | 'check' | 'check-circle' | 'alert-circle' | 'camera' | 'file';
  size?: 'small' | 'medium' | 'large';
}) {
  const paths: Record<typeof name, ReactNode> = {
    'arrow-left': <path d="M19 12H5m6 6-6-6 6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    'check-circle': (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    'alert-circle': (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v5m0 3h.01" />
      </>
    ),
    camera: (
      <>
        <path d="M4 8h3l1.5-2h7L17 8h3v10H4z" />
        <circle cx="12" cy="13" r="3" />
      </>
    ),
    file: (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v5h5" />
      </>
    ),
  };

  return (
    <svg className={`sds-icon sds-icon-${size}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
