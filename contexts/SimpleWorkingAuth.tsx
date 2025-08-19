import { supabase } from '@/lib/supabase';
import { Session, User } from '@supabase/supabase-js';
import { router } from 'expo-router';
import React from 'react';

export interface UserProfile {
  id: string; email: string; name: string; role: 'superadmin' | 'preschool_admin' | 'teacher' | 'parent'; preschool_id: string | null; avatar_url: string | null; phone: string | null; is_active: boolean; auth_user_id: string;
  home_address: string | null; home_city: string | null; home_postal_code: string | null;
  work_company: string | null; work_position: string | null; work_address: string | null; work_phone: string | null;
  emergency_contact_1_name: string | null; emergency_contact_1_phone: string | null; emergency_contact_1_relationship: string | null;
  emergency_contact_2_name: string | null; emergency_contact_2_phone: string | null; emergency_contact_2_relationship: string | null;
  relationship_to_child: string | null; pickup_authorized: string | null;
  profile_completed_at: string | null; profile_completion_status: 'incomplete' | 'in_progress' | 'complete'; created_at: string; updated_at: string;
}

interface AuthContextType {
  user: User | null; profile: UserProfile | null; session: Session | null; loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>; signUp: (email: string, password: string, userData: any) => Promise<{ error?: string }>;
  signOut: () => Promise<void>; refreshProfile: () => Promise<void>; resetPassword: (email: string) => Promise<{ error?: string }>; updatePassword: (password: string) => Promise<{ error?: string }>;
  hasRole: (role: string) => boolean; isRole: (role: string) => boolean;
}

const AuthContext = React.createContext<AuthContextType | null>(null);

interface AuthProviderProps { children: React.ReactNode; }
interface AuthProviderState { user: User | null; profile: UserProfile | null; session: Session | null; loading: boolean; }

class AuthProviderClass extends React.Component<AuthProviderProps, AuthProviderState> {
  private authListener: any;
  constructor(props: AuthProviderProps) { super(props); this.state = { user: null, profile: null, session: null, loading: true }; }

  async componentDidMount() {
    try {
      const { data } = await supabase.auth.getSession();
      this.setState({ session: data.session, user: data.session?.user || null });
      if (data.session?.user) await this.loadProfile(data.session.user.id); else this.setState({ loading: false });
      const { data: listener } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          if (this.state.user?.id !== session.user.id) { this.setState({ session, user: session.user }); await this.loadProfile(session.user.id); }
          else { this.setState({ session, user: session.user }); }
        } else if (event === 'SIGNED_OUT') {
          this.setState({ session: null, user: null, profile: null, loading: false });
          setTimeout(() => { try { router.replace('/'); } catch { try { router.push('/'); } catch {} } }, 100);
        } else { this.setState({ session, user: session?.user || null }); }
      });
      this.authListener = listener;
    } catch { this.setState({ loading: false }); }
  }
  componentWillUnmount() { if (this.authListener && this.authListener.subscription) { this.authListener.subscription.unsubscribe(); } }

  loadProfile = async (userId: string) => {
    try {
      this.setState({ loading: true });
      const { data, error } = await supabase.from('users').select('*').eq('auth_user_id', userId).maybeSingle();
      if (!error && data) { this.handleProfileData(data); return; }
      this.setState({ profile: null, loading: false });
    } catch { this.setState({ profile: null, loading: false }); }
  };

  handleProfileData = (data: any) => {
    const profileData: UserProfile = { id: data.id, email: data.email, name: data.name, role: data.role, preschool_id: data.preschool_id, auth_user_id: data.auth_user_id, is_active: data.is_active, avatar_url: data.avatar_url, phone: data.phone, home_address: data.home_address, home_city: data.home_city, home_postal_code: data.home_postal_code, work_company: data.work_company, work_position: data.work_position, work_address: data.work_address, work_phone: data.work_phone, emergency_contact_1_name: data.emergency_contact_1_name, emergency_contact_1_phone: data.emergency_contact_1_phone, emergency_contact_1_relationship: data.emergency_contact_1_relationship, emergency_contact_2_name: data.emergency_contact_2_name, emergency_contact_2_phone: data.emergency_contact_2_phone, emergency_contact_2_relationship: data.emergency_contact_2_relationship, relationship_to_child: data.relationship_to_child, pickup_authorized: data.pickup_authorized, profile_completed_at: data.profile_completed_at, profile_completion_status: (data.profile_completion_status as any) || 'incomplete', created_at: data.created_at, updated_at: data.updated_at };
    this.setState({ profile: profileData, loading: false });
  };

  signIn = async (email: string, password: string) => {
    try { this.setState({ loading: true }); const { error } = await supabase.auth.signInWithPassword({ email: email.toLowerCase().trim(), password }); if (error) return { error: error.message }; return {}; } catch { return { error: 'An unexpected error occurred' }; } finally { this.setState({ loading: false }); }
  };
  signUp = async (email: string, password: string, userData: any) => {
    try { this.setState({ loading: true }); const { error } = await supabase.auth.signUp({ email: email.toLowerCase().trim(), password, options: { data: userData } }); if (error) return { error: error.message }; return {}; } catch { return { error: 'An unexpected error occurred' }; } finally { this.setState({ loading: false }); }
  };
  signOut = async () => { try { this.setState({ loading: true }); await supabase.auth.signOut(); } catch {} finally { this.setState({ loading: false }); } };

  resetPassword = async (email: string) => {
    try { this.setState({ loading: true }); const redirectTo = 'http://localhost:3000/auth/reset-password'; const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo }); if (error) return { error: error.message }; return {}; } catch { return { error: 'An unexpected error occurred' }; } finally { this.setState({ loading: false }); }
  };

  updatePassword = async (password: string) => {
    try { this.setState({ loading: true }); const { error } = await supabase.auth.updateUser({ password }); if (error) return { error: error.message }; return {}; } catch { return { error: 'An unexpected error occurred' }; } finally { this.setState({ loading: false }); }
  };

  refreshProfile = async () => { if (this.state.user) await this.loadProfile(this.state.user.id); };
  hasRole = (role: string) => this.state.profile?.role === role;
  isRole = (role: string) => this.state.profile?.role === role;

  render() {
    const value: AuthContextType = { user: this.state.user, profile: this.state.profile, session: this.state.session, loading: this.state.loading, signIn: this.signIn, signUp: this.signUp, signOut: this.signOut, refreshProfile: this.refreshProfile, resetPassword: this.resetPassword, updatePassword: this.updatePassword, hasRole: this.hasRole, isRole: this.isRole };
    return <AuthContext.Provider value={value}>{this.props.children}</AuthContext.Provider>;
  }
}

export const AuthProvider = (props: AuthProviderProps) => <AuthProviderClass {...props} />;
export const useAuth = (): AuthContextType => { const context = React.useContext(AuthContext); if (!context) throw new Error('useAuth must be used within an AuthProvider'); return context; };
export class AuthConsumer extends React.Component<{ children: (auth: AuthContextType) => React.ReactNode; }> { render() { return (<AuthContext.Consumer>{(context) => { if (!context) throw new Error('AuthConsumer must be used within an AuthProvider'); return this.props.children(context); }}</AuthContext.Consumer>); } }
