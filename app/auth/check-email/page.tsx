import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function CheckEmailPage() {
  return (
    <div className="container flex h-screen w-screen flex-col items-center justify-center">
      <div className="mx-auto w-full max-w-md">
        <Card>
          <CardHeader className="space-y-1">
            <div className="flex justify-center">
              <Icons.mail className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-center text-2xl">Check your email</CardTitle>
            <CardDescription className="text-center">
              We've sent you a verification link to your email address. Please check your inbox and
              click the link to verify your account.
            </CardDescription>
          </CardHeader>
          <CardContent className="mt-4 flex flex-col space-y-4">
            <p className="text-center text-sm text-muted-foreground">
              Didn't receive an email? Check your spam folder or try again.
            </p>
            <Button asChild variant="outline" className="mt-4">
              <Link href="/sign-in">Back to Sign In</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
