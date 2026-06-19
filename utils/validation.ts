export const validateEmail = (email: string): string | null => {
  if (!email.trim()) return 'Email requis';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Email invalide';
  return null;
};

export const validatePassword = (pw: string): string | null => {
  if (!pw) return 'Mot de passe requis';
  if (pw.length < 6) return 'Minimum 6 caractères';
  if (!/[0-9]/.test(pw)) return 'Doit contenir au moins un chiffre';
  return null;
};

export const validatePhone = (phone: string): string | null => {
  const d = phone.replace(/\D/g, '');
  if (!d) return 'Numéro requis';
  if (d.length !== 9) return 'Exactement 9 chiffres requis';
  return null;
};

export const getNameFromEmail = (email: string): string => {
  if (!email) return 'Utilisateur';
  return email
    .split('@')[0]
    .replace(/[._+\-]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
};