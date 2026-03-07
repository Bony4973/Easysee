import RegisterForm from '@/components/auth/register-form';

export default function RegisterPage() {
  return (
    <div className="flex min-h-[calc(100vh-12rem)] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-primary">
            Create a new account
          </h2>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}
