import { AuthForm } from '@/components/auth/auth-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Create Account | NexusPlay',
  description: 'Join millions of gamers on NexusPlay. Create your free account today.',
}

export default function SignupPage() {
  return <AuthForm mode="signup" />
}
