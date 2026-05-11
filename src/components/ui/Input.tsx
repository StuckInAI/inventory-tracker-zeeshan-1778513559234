import { clsx } from 'clsx';
import styles from '@/components/ui/Input.module.css';

type InputProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  className?: string;
  name?: string;
  autoComplete?: string;
};

export default function Input({
  value,
  onChange,
  placeholder,
  type = 'text',
  disabled = false,
  className,
  name,
  autoComplete,
}: InputProps) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className={clsx(styles.input, className)}
      name={name}
      autoComplete={autoComplete}
    />
  );
}
