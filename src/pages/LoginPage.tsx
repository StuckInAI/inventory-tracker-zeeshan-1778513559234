import { useState } from 'react';
import { ShoppingBag, LogIn } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { isSupabaseConfigured } from '@/lib/supabase';
import Button from '@/components/ui/Button';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import styles from '@/pages/LoginPage.module.css';

export default function LoginPage() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setError(null);
    const err = await signIn(email, password);
    if (err) {
      setError(err);
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logoWrapper}>
          <ShoppingBag size={36} color="var(--color-brand-primary)" />
        </div>
        <h1 className={styles.title}>Welcome back</h1>
        <p className={styles.subtitle}>Sign in to access the product listings</p>

        {!isSupabaseConfigured && (
          <div className={styles.demoBanner}>
            <strong>Demo Mode:</strong> Supabase is not configured. Connect it to enable real authentication.
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <FormField label="Email">
            <Input
              type="email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </FormField>

          <FormField label="Password">
            <Input
              type="password"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </FormField>

          {error && (
            <div className={styles.errorBanner}>{error}</div>
          )}

          <Button type="submit" loading={loading} size="lg" className={styles.submitBtn}>
            <LogIn size={16} />
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
}
