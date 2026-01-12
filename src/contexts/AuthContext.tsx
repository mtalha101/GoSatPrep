import {
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  User as FirebaseUser,
  GoogleAuthProvider,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { auth, db } from '../lib/firebase';
import type { CompletedAssessment, Profile } from '../types/database.types';

interface User {
  id: string;
  email: string;
  emailVerified: boolean;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signUp: (email: string, password: string, displayName: string) => Promise<{ error: Error | null; isNewUser?: boolean }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null; isNewUser?: boolean }>;
  signInWithGoogle: () => Promise<{ error: Error | null; isNewUser?: boolean }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: Error | null }>;
  sendVerificationEmail: () => Promise<{ error: Error | null }>;
  reloadUser: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  // Convert Firebase user to our User type
  const firebaseUserToUser = (firebaseUser: FirebaseUser): User => ({
    id: firebaseUser.uid,
    email: firebaseUser.email || '',
    emailVerified: firebaseUser.emailVerified,
  });

  // Create or get profile from Firestore
  // Returns both the profile and a flag indicating if the user was newly created
  const getOrCreateProfile = async (firebaseUser: FirebaseUser, displayName?: string): Promise<{ profile: Profile; isNewUser: boolean }> => {
    const userRef = doc(db, 'users', firebaseUser.uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const data = userSnap.data();

      // Convert completedAssessments from Firestore timestamps to Date objects
      let completedAssessments: CompletedAssessment[] | undefined;
      if (data.completedAssessments && Array.isArray(data.completedAssessments)) {
        completedAssessments = data.completedAssessments.map((assessment: any) => ({
          ...assessment,
          completedAt: assessment.completedAt?.toDate ? assessment.completedAt.toDate() : (assessment.completedAt ? new Date(assessment.completedAt.seconds * 1000) : new Date()),
        }));
      }

      return {
        profile: {
          id: firebaseUser.uid,
          displayName: data.displayName || firebaseUser.displayName || 'User',
          avatarUrl: data.avatarUrl || firebaseUser.photoURL || undefined,
          role: data.role || 'student',
          studyStreak: data.studyStreak || 0,
          totalXp: data.totalXp || 0,
          dailyGoalMinutes: data.dailyGoalMinutes || 30,
          preferredSubjects: data.preferredSubjects || ['math', 'english'],
          darkMode: data.darkMode || false,
          completedAssessments,
          createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : (data.createdAt ? new Date(data.createdAt.seconds * 1000) : undefined),
        },
        isNewUser: false,
      };
    } else {
      // Create new profile
      const newProfile: Profile = {
        id: firebaseUser.uid,
        displayName: displayName || firebaseUser.displayName || 'User',
        avatarUrl: firebaseUser.photoURL || undefined,
        role: 'student',
        studyStreak: 0,
        totalXp: 0,
        dailyGoalMinutes: 30,
        preferredSubjects: ['math', 'english'],
        darkMode: false,
        completedAssessments: [],
        createdAt: new Date(),
      };

      // Prepare data for Firestore (remove undefined values)
      const profileData: any = {
        displayName: newProfile.displayName,
        role: newProfile.role,
        studyStreak: newProfile.studyStreak,
        totalXp: newProfile.totalXp,
        dailyGoalMinutes: newProfile.dailyGoalMinutes,
        preferredSubjects: newProfile.preferredSubjects,
        darkMode: newProfile.darkMode,
        completedAssessments: newProfile.completedAssessments,
        createdAt: newProfile.createdAt,
      };

      // Only include avatarUrl if it's defined
      if (newProfile.avatarUrl) {
        profileData.avatarUrl = newProfile.avatarUrl;
      }

      await setDoc(userRef, profileData);

      return {
        profile: newProfile,
        isNewUser: true,
      };
    }
  };

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUserToUser(firebaseUser));
        const { profile } = await getOrCreateProfile(firebaseUser);
        setProfile(profile);
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, displayName: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await sendEmailVerification(userCredential.user);
      const { profile, isNewUser } = await getOrCreateProfile(userCredential.user, displayName);
      setUser(firebaseUserToUser(userCredential.user));
      setProfile(profile);
      return { error: null, isNewUser };
    } catch (error: any) {
      return { error: error as Error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const { profile, isNewUser } = await getOrCreateProfile(userCredential.user);
      setUser(firebaseUserToUser(userCredential.user));
      setProfile(profile);
      return { error: null, isNewUser };
    } catch (error: any) {
      return { error: error as Error };
    }
  };

  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      const { profile, isNewUser } = await getOrCreateProfile(userCredential.user);
      setUser(firebaseUserToUser(userCredential.user));
      setProfile(profile);
      return { error: null, isNewUser };
    } catch (error: any) {
      return { error: error as Error };
    }
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      setUser(null);
      setProfile(null);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return { error: null };
    } catch (error: any) {
      return { error: error as Error };
    }
  };

  const sendVerificationEmail = async () => {
    try {
      const currentUser = auth.currentUser;
      if (currentUser) {
        await sendEmailVerification(currentUser);
        return { error: null };
      }
      return { error: new Error('No user logged in') };
    } catch (error: any) {
      return { error: error as Error };
    }
  };

  const reloadUser = async () => {
    try {
      const currentUser = auth.currentUser;
      if (currentUser) {
        await reload(currentUser);
        // Update state after reload
        setUser(firebaseUserToUser(currentUser));
      }
    } catch (error) {
      console.error('Error reloading user:', error);
    }
  };

  const refreshProfile = async () => {
    try {
      const currentUser = auth.currentUser;
      if (currentUser) {
        const { profile } = await getOrCreateProfile(currentUser);
        setProfile(profile);
      }
    } catch (error) {
      console.error('Error refreshing profile:', error);
    }
  };

  const value = {
    user,
    profile,
    loading,
    signUp,
    signIn,
    signInWithGoogle,
    signOut,
    resetPassword,
    sendVerificationEmail,
    reloadUser,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}