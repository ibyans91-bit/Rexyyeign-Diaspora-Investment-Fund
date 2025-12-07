import { useState } from 'react';
import { signUpSchema, type SignUpFormData } from '@/lib/validation/auth';
import { createClient } from '@/lib/supabase/client';
const supabase = createClient();
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export function useSignUp() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const signUp = async (formData: SignUpFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      // Validate the form data
      const validatedData = signUpSchema.parse(formData);

      // Sign up the user with Supabase
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: validatedData.email,
        password: validatedData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            // You can add additional user metadata here
            signup_method: 'email',
          },
        },
      });

      if (signUpError) {
        throw signUpError;
      }

      // Check if email confirmation is required
      if (data.user?.identities?.length === 0) {
        throw new Error('This email is already registered. Please sign in instead.');
      }

      // Show success message
      toast.success('Success!', {
        description: 'Please check your email to confirm your account.',
        duration: 5000,
      });

      // Redirect to a success page or login
      router.push('/auth/check-email');
    } catch (err) {
      console.error('Sign up error:', err);
      const errorMessage = 
        err instanceof Error ? err.message : 'An error occurred during sign up';
      setError(errorMessage);
      toast.error('Error', {
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return { signUp, isLoading, error };
}
