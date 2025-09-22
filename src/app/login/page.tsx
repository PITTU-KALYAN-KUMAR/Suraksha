"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useUIText } from "@/lib/language-context";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ShieldCheck, LogIn } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);
  const uiText = useUIText();

  const formSchema = z.object({
    email: z.string().email({ message: "Invalid email address." }),
    password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  });

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      // First, check if the user is an admin
      const adminDocRef = doc(db, "admins", values.email);
      const adminDoc = await getDoc(adminDocRef);

      if (adminDoc.exists()) {
        // This is a potential admin, check password
        const adminData = adminDoc.data();
        if (adminData.password === values.password) {
          if (typeof window !== 'undefined') {
            localStorage.setItem('userEmail', values.email);
            localStorage.setItem('userType', 'admin');
          }
          router.push("/admin/dashboard");
        } else {
          toast({
            variant: "destructive",
            title: uiText.invalidCredentials,
            description: uiText.checkPasswordTryAgain
          });
        }
        return;
      }

      // If not admin, check if the user is a citizen
      const userDocRef = doc(db, "users", values.email);
      const userDoc = await getDoc(userDocRef);
      if (userDoc.exists()) {
        const userData = userDoc.data();
        if (userData.password === values.password) {
          if (typeof window !== 'undefined') {
            localStorage.setItem('userEmail', values.email);
            localStorage.setItem('userType', 'citizen');
          }
          router.push("/dashboard");
        } else {
          toast({
            variant: "destructive",
            title: uiText.invalidCredentials,
            description: uiText.checkPasswordTryAgain
          });
        }
        return;
      }

      // If not found in either collection
      toast({
        variant: "destructive",
        title: uiText.accountNotFound,
        description: uiText.noAccountSignUpFirst
      });
    } catch (error) {
      console.error("Error logging in:", error);
      toast({
        variant: "destructive",
        title: uiText.loginFailed,
        description: uiText.unexpectedErrorOccurred
      });
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Simple Navbar */}
      <nav className="bg-white shadow-md border-b border-gray-200">
        <div className="container mx-auto flex items-center justify-between p-4">
          <Link href="/" className="flex items-center space-x-3">
            <div className="bg-blue-800 p-2 rounded-lg">
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-900">{uiText.suraksha}</h1>
              <p className="text-xs text-gray-500">{uiText.emergencyResponsePortal}</p>
            </div>
          </Link>
          <div className="text-xs text-gray-500">
            {uiText.governmentOfIndia}
          </div>
        </div>
      </nav>

      {/* Login Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 py-8">

        <div className="w-full max-w-md">
        <Card className="shadow-2xl border border-gray-200">
          <CardHeader className="text-center space-y-4 bg-gradient-to-b from-blue-50 to-white rounded-t-lg">
            <div className="mx-auto h-16 w-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
              <ShieldCheck className="h-8 w-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900">{uiText.surakshPortal}</CardTitle>
              <CardDescription className="text-gray-600 mt-2">
                {uiText.enterCredentials}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {isClient ? (
              <>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium">{uiText.emailAddress}</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="m@example.com" 
                                className="h-12 border-gray-300 focus:border-blue-500"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium">{uiText.password}</FormLabel>
                            <FormControl>
                              <Input 
                                type="password" 
                                className="h-12 border-gray-300 focus:border-blue-500"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        className="w-full h-12 font-semibold bg-blue-800 hover:bg-blue-900"
                      >
                        <LogIn className="mr-2 h-5 w-5" /> 
                        {uiText.loginToPortal}
                      </Button>
                    </div>
                  </form>
                </Form>
                
                <Separator className="my-6" />
                <div className="text-center text-sm text-gray-600">
                  {uiText.dontHaveAccount}{" "}
                  <Link href="/signup" className="font-medium text-blue-800 hover:text-blue-900 underline">
                    {uiText.signup}
                  </Link>
                </div>

                {/* Emergency Contact */}
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm font-medium text-red-800">{uiText.emergencyHelplineLabel}</p>
                  <p className="text-xs text-red-700 mt-1">
                    {uiText.forImmediateAssistance}: <strong>112</strong> | {uiText.disasterHelplineLabel}: <strong>1070</strong>
                  </p>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center p-8">
                  <LogIn className="h-6 w-6 animate-spin text-blue-600" />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-gray-500">
          <p>&copy; 2025 {uiText.governmentOfIndia} | {uiText.nationalDisasterManagementAuthority}</p>
          <p className="mt-1">{uiText.securedBySSL}</p>
        </div>
      </div>
      </div>
    </div>
  );
}