import { AuthForm } from '@/components/auth/auth-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign In | NexusPlay',
  description: 'Sign in to your NexusPlay account and continue your gaming journey.',
}

export default function LoginPage() {
  return <AuthForm mode="login" />
}
