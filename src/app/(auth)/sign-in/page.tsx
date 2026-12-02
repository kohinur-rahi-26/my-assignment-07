
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Button,
  
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { signIn } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function SigInPage() {
  const [error, setError] = useState("");

  const onSubmit = async(e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData)

    const { data: resData, error } = await signIn.email({
      email: data.email as string,
      password: data.password as string,
      rememberMe: true,
      callbackURL: "/",
    });

    if (error) {
      toast.error(error.message as string);
    }
    
  };
  const handleGoogleSignIn = async()=>{
      const data = await signIn.social({
      provider: "google",
    });
    console.log(data)
  };
  const handleGithubSignIn = async () => {
  const data = await signIn.social({
    provider: "github",
    callbackURL: "/",
  });

  console.log(data);
};

  return (
    <div className="min-h-screen bg-[#f0f5f1] flex items-center justify-center px-4 py-8">

      <div className="w-full max-w-md">

        {/* Heading */}
        <div className="text-center mb-5">
          <h1 className="text-2xl font-bold text-gray-900">
           সাইন ইন
          </h1>

        </div>

        {/* Signin Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

          <Form
            className="flex flex-col gap-4"
            onSubmit={onSubmit}
          >
           
            {/* Email */}
            <TextField
              isRequired
              name="email"
              type="email"
              validate={(value) => {
                if (
                  !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)
                ) {
                  return "সঠিক ইমেইল ঠিকানা লিখুন";
                }

                return null;
              }}
            >
              <Label>ইমেইল</Label>
              <Input placeholder="you24@gmail.com" />
              <FieldError />
            </TextField>

            {/* Password */}
            <TextField
              isRequired
              name="password"
              type="password"
              minLength={8}
              validate={(value) => {
                if (value.length < 8) {
                  return "কমপক্ষে ৮ অক্ষরের পাসওয়ার্ড দিন";
                }

                return null;
              }}
            >
              <Label>পাসওয়ার্ড</Label>
              <Input placeholder="পাসওয়ার্ড লিখুন" />
             
              <FieldError />
            </TextField>

          

            {error && (
              <p className="text-sm text-red-500">
                {error}
              </p>
            )}

            {/* Signin Button */}
            <Button
              type="submit"

              className="w-full bg-green-700 text-white hover:bg-green-800"
            >
              সাইন ইন
            </Button>

          </Form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="h-px bg-gray-200 flex-1" />
            <span className="text-xs text-gray-500">অথবা</span>
            <div className="h-px bg-gray-200 flex-1" />
          </div>

          {/* Social Signin */}
          <div className="grid grid-cols-2 gap-2">

            <Button
              type="button"
              onClick={handleGoogleSignIn}
              variant="secondary"
              className="w-full text-xs"
            >
              🌐 Google দিয়ে সাইন আপ
            </Button>

            <Button
              type="button"
              onClick={handleGithubSignIn}
              variant="secondary"
              className="w-full text-xs"
            >
              GitHub দিয়ে সাইন আপ
            </Button>

          </div>

          {/* Sign In Link */}
          <p className="text-center text-sm text-gray-600 mt-5">
            অ্যাকাউন্ট নেই? {" "}
            <Link
              href="/sign-up"
              className="text-green-700 font-semibold hover:underline"
            >
              সাইন আপ করুন
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
