
"use client";

import { useEffect, useState } from "react";
import { useSession, authClient } from "@/lib/auth-client";
import { Label, ProgressBar } from "@heroui/react";
import Image from "next/image";
import { LogOut, User } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();

  // Better Auth Session
  const { data: session, isPending } = useSession();

  const user = session?.user;

  // States
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  // Set User Name
  useEffect(() => {
    if (user) {
      setName(user.name || "");
    }
  }, [user]);

  // Update Profile
 const handleUpdate = async (e: any) => {
    e.preventDefault();
    setMessage("false");

   

    if (!name.trim()) {
      setMessage("নাম লিখুন।");
      setIsError(true);
      return;
    }

    try {
      setIsLoading(true);

      const { error } = await authClient.updateUser({
        name: name.trim(),
      });

      if (error) {
        setMessage(error.message || "প্রোফাইল আপডেট করা যায়নি।");
        setIsError(true);
        return;
      }

      setMessage("প্রোফাইল সফলভাবে আপডেট হয়েছে!");
    } catch {
      setMessage("আপডেট করা যায়নি। আবার চেষ্টা করুন।");
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  // Sign Out
  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);

      const { error } = await authClient.signOut();

      if (error) {
        setMessage(error.message || "Sign out করা যায়নি।");
        setIsError(true);
        return;
      }

      router.push("/sign-in");
      router.refresh();
    } catch {
      setMessage("Sign out করা যায়নি। আবার চেষ্টা করুন।");
      setIsError(true);
    } finally {
      setIsSigningOut(false);
    }
  };

  // Loading
  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f0f5f0]">
        <ProgressBar
          aria-label="Loading"
          className="w-64"
          value={100}
        >
          <Label>Loading...</Label>
          <ProgressBar.Output />
          <ProgressBar.Track>
            <ProgressBar.Fill />
          </ProgressBar.Track>
        </ProgressBar>
      </div>
    );
  }

  // Not Logged In
  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f0f5f0]">
        <div className="text-center">
          <p className="mb-3 text-sm text-gray-600">
            প্রোফাইল দেখতে Sign In করুন।
          </p>

          <button
            onClick={() => router.push("/sign-in")}
            className="rounded-md bg-[#078b42] px-5 py-2 text-sm font-medium text-white"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f0f5f0] px-4 py-8">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-5">
          <h1 className="text-xl font-bold text-gray-800">
            আমার প্রোফাইল
          </h1>

          <p className="mt-1 text-xs text-gray-500">
            আপনার অ্যাকাউন্টের তথ্য দেখুন এবং আপডেট করুন।
          </p>
        </div>

        {/* Profile Information Card */}
        <div className="mb-3 flex flex-col items-center justify-between gap-4 rounded-xl border border-[#e2eae2] bg-white p-4 sm:flex-row">

          {/* User Details */}
          <div className="flex items-center gap-3">

            <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
             
                <Image
                  src={user.image || "/default-avatar.png"}
                  width={100}
                  height={100}
                  alt="Profile"
                  className="h-full w-full object-cover"
                  unoptimized
                />
              
            </div>

            <div>
              <h2 className="text-sm font-bold text-gray-800">
                {user.name}
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {user.email}
              </p>
            </div>

          </div>

          {/* Sign Out Button */}
          <button
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="flex items-center gap-2 rounded-md border border-red-400 px-3 py-2 text-xs font-medium text-red-500 transition hover:bg-red-50 disabled:opacity-50"
          >
            <LogOut size={15} />
            {isSigningOut ? "Signing Out..." : "সাইন আউট"}
          </button>

        </div>

        {/* Update Profile Card */}
        <div className="rounded-xl border border-[#e2eae2] bg-white p-5">

          <h2 className="mb-5 text-sm font-semibold text-gray-800">
            তথ্য
          </h2>

          <form onSubmit={handleUpdate}>

            {/* Name Input */}
            <div className="mb-4">
              <label className="mb-2 block text-xs font-medium text-gray-700">
                নাম
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="আপনার নাম লিখুন"
                required
                className="h-9 w-full rounded-md border border-gray-200 px-3 text-xs text-gray-700 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="mb-2 block text-xs font-medium text-gray-700">
                ইমেইল
              </label>

              <input
                type="email"
                value={user.email}
                readOnly
                className="h-9 w-full cursor-not-allowed rounded-md border border-gray-200 bg-gray-50 px-3 text-xs text-gray-500 outline-none"
              />
            </div>

            {/* Message */}
            {message && (
              <p
                className={`mb-3 text-xs ${
                  isError ? "text-red-600" : "text-green-700"
                }`}
              >
                {message}
              </p>
            )}

            {/* Update Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="h-9 w-full rounded-md bg-[#078b42] text-xs font-semibold text-white shadow-sm transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "আপডেট হচ্ছে..." : "আপডেট"}
            </button>

          </form>

        </div>

      </div>
    </main>
  );
}
