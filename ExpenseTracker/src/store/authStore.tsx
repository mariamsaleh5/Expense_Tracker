import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type User = {
  id: number;
  name: string;
  email: string;
};

type AuthState = {
  token: string | null;
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  hasFaceRegistered: boolean;
};
type AuthAction =
  | { type: "LOGIN"; payload: { token: string; user: User } }
  | { type: "LOGOUT" }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_FACE_REGISTERED"; payload: boolean };


const initialState: AuthState = {
  token: null,
  user: null,
  isLoggedIn: false,
  isLoading: true,
  hasFaceRegistered: false,
};
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        token: action.payload.token,
        user: action.payload.user,
        isLoggedIn: true,
        isLoading: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        token: null,
        user: null,
        isLoggedIn: false,
        isLoading: false,
      };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case "SET_FACE_REGISTERED":
  return {
    ...state,
    hasFaceRegistered: action.payload,
  };
    default:
      return state;
      

  }
}

type AuthContextType = AuthState & {
  login: (token: string, user: User, hasFaceRegisteredFromServer?: boolean) => Promise<void>;
  logout: () => Promise<void>;
  setFaceRegistered: (value: boolean) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // Restore session from AsyncStorage on app start
    const restoreSession = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const userJson = await AsyncStorage.getItem('user');
        const faceRegistered = await AsyncStorage.getItem('face_registered');
        if (token && userJson) {
          const user = JSON.parse(userJson);
          dispatch({ type: 'LOGIN', payload: { token, user } });
          dispatch({ type: 'SET_FACE_REGISTERED', payload: faceRegistered === 'true' });
        } else {
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      } catch {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };
    restoreSession();
  }, []);

  const login = async (token: string, user: User, hasFaceRegisteredFromServer?: boolean) => {
    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('user', JSON.stringify(user));

    // Determine face registration status: prefer the server value if provided
    // (it reads from DB), otherwise fall back to what's already in AsyncStorage.
    let faceRegistered: boolean;
    if (hasFaceRegisteredFromServer !== undefined) {
      faceRegistered = hasFaceRegisteredFromServer;
      await AsyncStorage.setItem('face_registered', faceRegistered ? 'true' : 'false');
    } else {
      const stored = await AsyncStorage.getItem('face_registered');
      faceRegistered = stored === 'true';
    }

    dispatch({ type: 'LOGIN', payload: { token, user } });
    dispatch({ type: 'SET_FACE_REGISTERED', payload: faceRegistered });
  };

  const logout = async () => {
    await AsyncStorage.multiRemove(['token', 'user', 'face_registered']);
    dispatch({ type: 'SET_FACE_REGISTERED', payload: false });
    dispatch({ type: 'LOGOUT' });
  };
  const setFaceRegistered = async (value: boolean) => {
  await AsyncStorage.setItem(
    "face_registered",
    value ? 'true' : 'false'
  );

  dispatch({
    type: "SET_FACE_REGISTERED",
    payload: value,
  });
};

  return (
    <AuthContext.Provider
  value={{
    ...state,
    login,
    logout,
    setFaceRegistered,
  }}
>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
