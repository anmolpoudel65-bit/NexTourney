import type { Metadata } from 'next';
import { RegisterForm } from '@/components/auth/RegisterForm';

export const metadata: Metadata = {
  title: 'Register',
  description:
    'Create a NexTourney account to register your esports team or host tournaments.',
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center bg-[radial-gradient(ellipse_at_top,_rgba(13,148,136,0.14),_#0F172A_60%)] px-4 py-12 sm:px-6 lg:px-8">
      <RegisterForm />
    </div>
  );
}
