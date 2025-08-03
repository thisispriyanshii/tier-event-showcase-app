'use client';

import { SignOutButton, useUser } from "@clerk/nextjs";
import { useRouter } from 'next/navigation';

export default function AuthButton() {
  const { isSignedIn } = useUser();
  const router = useRouter();

  return (
    <div className="fixed top-4 right-4">
      {isSignedIn ? (
        <SignOutButton>
          <button className="bg-red-50 text-red-600 px-6 py-2 rounded-lg font-semibold hover:bg-red-100 transition-colors">
            Sign Out
          </button>
        </SignOutButton>
      ) : (
        <button 
          onClick={() => router.push('/sign-in')}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Sign In
        </button>
      )}
    </div>
  );
}
