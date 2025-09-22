"use client";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, ShieldCheck, Bell, User, Phone, MapPin, Users, Globe, Clock, Award } from 'lucide-react';
import { useUIText } from '@/lib/language-context';

export default function LandingPageClient() {
  const uiText = useUIText();
  
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Government Header */}
      <div className="bg-orange-600 text-white py-2 px-4">
        <div className="container mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <span>Government of India</span>
            <span>•</span>
            <span>National Disaster Management Authority</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Last Updated: {new Date().toLocaleDateString('en-IN')}</span>
          </div>
        </div>
      </div>
      {/* Main Navbar */}
      <nav className="bg-white shadow-lg border-b-4 border-orange-500">
        <div className="container mx-auto flex items-center justify-between p-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-800 p-3 rounded-lg">
                <ShieldCheck className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-blue-900">{uiText.appTitle}</h1>
                <p className="text-sm text-gray-600">National Emergency Response Portal</p>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="#" className="text-gray-700 hover:text-blue-800 font-medium">{uiText.home}</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-800 font-medium">Services</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-800 font-medium">Resources</Link>
            <Link href="#" className="text-gray-700 hover:text-blue-800 font-medium">Contact</Link>
          </div>
        </div>
      </nav>
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-blue-50 to-white py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="inline-block bg-blue-800 p-6 rounded-2xl shadow-lg">
                <ShieldCheck className="h-16 w-16 text-white mx-auto" />
              </div>
              <h1 className="text-5xl font-bold text-blue-900 leading-tight">
                {uiText.appTitle}
              </h1>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                Official Emergency Response and Disaster Management System by the Government of India. Ensuring citizen safety through technology and coordinated response mechanisms.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg" className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-4 text-lg font-semibold">
                  <Link href="/login">
                    <User className="mr-2 h-5 w-5" />
                    {uiText.login}
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-blue-800 text-blue-800 hover:bg-blue-50 px-8 py-4 text-lg font-semibold">
                  <Link href="/admin/login">
                    <ShieldCheck className="mr-2 h-5 w-5" />
                    {uiText.admin} {uiText.login}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
