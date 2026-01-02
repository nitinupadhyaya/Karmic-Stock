export const getReturnTo = () => {
  if (typeof window === 'undefined') return null;
  return sessionStorage.getItem('returnTo');
};

export const setReturnTo = (path: string) => {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem('returnTo', path);
};

export const clearReturnTo = () => {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem('returnTo');
};
