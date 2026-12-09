import type { Metadata } from 'next';
import { LoginForm } from '@/components/auth/LoginForm';

export const metadata: Metadata = {
  title: 'Login',
  description: 'Sign in to your NexTourney player, organizer, or referee account.',
};

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.16),_#0F172A_60%)] px-4 py-12 sm:px-6 lg:px-8">
      <LoginForm />
    </div>
  );
}
