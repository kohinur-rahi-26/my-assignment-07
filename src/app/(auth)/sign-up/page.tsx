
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
import { signIn, signUp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function SignUpPage() {
    
  const [error, setError] = useState("");
   const router = useRouter();

  const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
   

    if (data.password !== data.confirmPassword) {
      setError("পাসওয়ার্ড দুটি মিলছে না!");
      return;
    }
    setError("");

    const { data: resData, error } = await signUp.email({
      email: data.email as string,
      password: data.password as string,
      name: data.name as string,
    });
    // console.log(resData,error)
    if(resData?.user.name){
        toast.success("Account Create Successfully,Login to continue ")
        router.push("/sign-in")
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
            অ্যাকাউন্ট তৈরি করুন
          </h1>

          <p className="text-xs text-gray-500 mt-2">
            নিচের তথ্য দিয়ে আপনার নতুন অ্যাকাউন্ট খুলুন
          </p>
        </div>

        {/* Signup Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">

          <Form
            className="flex flex-col gap-4"
            onSubmit={onSubmit}
          >

            {/* Name */}
            <TextField
              isRequired
              name="name"
            >
              <Label>নাম</Label>
              <Input placeholder="যেমন: রহিম উদ্দিন" />
              <FieldError />
            </TextField>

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
              <Input placeholder="কমপক্ষে ৮ অক্ষরের " />
            
              <FieldError />
            </TextField>

            {/* Confirm Password */}
            <TextField
              isRequired
              name="confirmPassword"
              type="password"
            >
              <Label>পাসওয়ার্ড নিশ্চিত করুন</Label>
              <Input placeholder="আবার লিখুন" />
              <FieldError />
            </TextField>

            {error && (
              <p className="text-sm text-red-500">
                {error}
              </p>
            )}

            {/* Signup Button */}
            <Button
              type="submit"
              className="w-full bg-green-700 text-white hover:bg-green-800"
            >
              অ্যাকাউন্ট তৈরি করুন
            </Button>

          </Form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="h-px bg-gray-200 flex-1" />
            <span className="text-xs text-gray-500">অথবা</span>
            <div className="h-px bg-gray-200 flex-1" />
          </div>

          {/* Social Signup */}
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
            আগে থেকেই অ্যাকাউন্ট আছে?{" "}
            <Link
              href="/sign-in"
              className="text-green-700 font-semibold hover:underline"
            >
              সাইন ইন করুন
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
