import Link from 'next/link';
import { LoginForm } from '@/components/forms/login-form';
import { UsersIcon } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="container relative hidden h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
      {/* Left Side - Branding */}
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary" />
        <Link
          href="/"
          className="relative z-20 flex items-center text-lg font-medium"
        >
          <UsersIcon className="mr-2 h-6 w-6" />
          Chama Wallet
        </Link>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              &ldquo;This platform has revolutionized how we manage our chama group. Real-time updates, secure transactions, and beautiful analytics all in one place.&rdquo;
            </p>
            <footer className="text-sm">Sarah M., Chama Treasurer</footer>
          </blockquote>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="lg:p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              Welcome back
            </h1>
            <p className="text-sm text-muted-foreground">
              Enter your credentials to access your chama account
            </p>
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
