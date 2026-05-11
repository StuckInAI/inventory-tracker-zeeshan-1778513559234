import { clsx } from 'clsx';
import styles from '@/components/ui/Textarea.module.css';

type TextareaProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  rows?: number;
  disabled?: boolean;
  className?: string;
  name?: string;
};

export default function Textarea({
  value,
  onChange,
  placeholder,
  rows = 4,
  disabled = false,
  className,
  name,
}: TextareaProps) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      disabled={disabled}
      className={clsx(styles.textarea, className)}
      name={name}
    />
  );
}
