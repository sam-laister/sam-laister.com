import type { Cipher } from './posts';

// Must match the encrypt() in vite.config.ts
const PBKDF2_ITERATIONS = 600_000;

const fromBase64 = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0));

/** Decrypts a protected post body. Rejects if the password is wrong. */
export async function decrypt(cipher: Cipher, password: string): Promise<string> {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: fromBase64(cipher.salt), iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  );
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromBase64(cipher.iv) }, key, fromBase64(cipher.data));
  return new TextDecoder().decode(plain);
}
