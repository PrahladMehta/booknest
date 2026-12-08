import { useCallback, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/constants';
import { AuthContext } from './AuthContext';

// Seeded so the app can be tried without registering first.
const DEMO_USER = {
  id: 'user-demo',
  fullName: 'Demo Reader',
  email: 'demo@booknest.com',
  password: 'Demo@123',
  joinedAt: '2026-01-15T10:00:00.000Z',
};

// Never keep the password on the logged-in user object.
const toPublicUser = (user) => {
  const publicUser = { ...user };
  delete publicUser.password;
  return publicUser;
};

export default function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage(STORAGE_KEYS.users, [DEMO_USER]);
  const [currentUser, setCurrentUser] = useLocalStorage(STORAGE_KEYS.currentUser, null);

  const register = useCallback(
    ({ fullName, email, password }) => {
      const normalizedEmail = email.trim().toLowerCase();

      if (users.some((user) => user.email === normalizedEmail)) {
        return { ok: false, error: 'An account with this email already exists. Try logging in instead.' };
      }

      const newUser = {
        id: `user-${Date.now()}`,
        fullName: fullName.trim(),
        email: normalizedEmail,
        password,
        joinedAt: new Date().toISOString(),
      };

      setUsers((prev) => [...prev, newUser]);
      return { ok: true, user: toPublicUser(newUser) };
    },
    [users, setUsers],
  );

  const login = useCallback(
    (email, password) => {
      const normalizedEmail = email.trim().toLowerCase();
      const match = users.find((user) => user.email === normalizedEmail && user.password === password);

      if (!match) {
        return { ok: false, error: 'Incorrect email or password. Please try again.' };
      }

      const user = toPublicUser(match);
      setCurrentUser(user);
      return { ok: true, user };
    },
    [users, setCurrentUser],
  );

  const logout = useCallback(() => setCurrentUser(null), [setCurrentUser]);

  const value = useMemo(
    () => ({ user: currentUser, isLoggedIn: Boolean(currentUser), register, login, logout }),
    [currentUser, register, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
