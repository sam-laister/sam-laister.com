import { useEffect, useState, type FormEvent } from 'react';
import type { Cipher } from '../lib/posts';
import { decrypt } from '../lib/crypto';

const STORAGE_KEY = 'post-password';

/**
 * Password gate for a protected post. The prerendered page only contains this
 * form; the body arrives as ciphertext and is decrypted in the browser. A
 * correct password is kept for the tab's session so other protected posts open too.
 */
export default function ProtectedBody({ cipher }: { cipher: Cipher }) {
  const [html, setHtml] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function unlock(pw: string, remembered = false) {
    setBusy(true);
    setError('');
    try {
      setHtml(await decrypt(cipher, pw));
      sessionStorage.setItem(STORAGE_KEY, pw);
    } catch {
      if (remembered) sessionStorage.removeItem(STORAGE_KEY);
      else setError('Wrong password.');
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    let saved: string | null = null;
    try { saved = sessionStorage.getItem(STORAGE_KEY); } catch { /* storage blocked */ }
    if (saved) void unlock(saved, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (html !== null) return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (password) void unlock(password);
  };

  return (
    <form className="gate" onSubmit={submit}>
      <p>This post is password protected.</p>
      <div className="row">
        <input
          type="password"
          aria-label="Password"
          autoComplete="current-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit" disabled={busy}>{busy ? 'Unlocking…' : 'Unlock'}</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}
