import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

import {
 
  Users,
  Globe,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SignupPage = () => {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="flex min-h-screen">
        {/* Left Side - Illustration */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-50 to-blue-50 items-center justify-center p-8">
          <div className="text-center">
            <div className="relative mb-8">
              {/* People illustration */}
              <div className="flex justify-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <div className="w-16 h-16 bg-green-200 rounded-full flex items-center justify-center">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center">
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
              </div>

              {/* World map with pins */}
              <div className="relative">
                <div className="w-64 h-40 bg-green-100 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Globe className="h-24 w-24 text-green-600" />
                  </div>
                  {/* Map pins */}
                  <div className="absolute top-4 left-8 w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="absolute top-8 right-12 w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="absolute bottom-6 left-16 w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="absolute bottom-8 right-8 w-3 h-3 bg-red-500 rounded-full"></div>

                  {/* Connecting lines */}
                  <svg className="absolute inset-0 w-full h-full">
                    <line
                      x1="20%"
                      y1="15%"
                      x2="35%"
                      y2="25%"
                      stroke="#ef4444"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                    <line
                      x1="35%"
                      y1="25%"
                      x2="70%"
                      y2="20%"
                      stroke="#ef4444"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                    <line
                      x1="70%"
                      y1="20%"
                      x2="60%"
                      y2="60%"
                      stroke="#ef4444"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Connect with Local Experts
            </h2>
            <p className="text-gray-600 max-w-md">
              Join our community of passionate travelers and local guides.
              Discover authentic experiences and share your local knowledge.
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {isLogin ? "Welcome Back" : "Create Your Account"}
              </h1>
              <p className="text-gray-600">
                {isLogin
                  ? "Sign in to access your account and continue exploring."
                  : "Join Local Tour Guide to discover amazing UK experiences."}
              </p>
            </div>

            {/* Tab Navigation */}
            <div className="flex mb-6">
              <Button
                variant={!isLogin ? "default" : "ghost"}
                className={`flex-1 ${
                  !isLogin ? "bg-green-600 hover:bg-green-700" : ""
                }`}
                onClick={() => setIsLogin(false)}
              >
                Sign Up
              </Button>
              <Button
                variant={isLogin ? "default" : "ghost"}
                className={`flex-1 ${
                  isLogin ? "bg-green-600 hover:bg-green-700" : ""
                }`}
                onClick={() => setIsLogin(true)}
              >
                Log In
              </Button>
            </div>

            {/* Form */}
            <form className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <Input placeholder="Enter your full name" />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="john.doe@example.com"
                  defaultValue="john.doe@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Password
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  defaultValue="••••••••"
                />
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Confirm Password
                  </label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    defaultValue="••••••••"
                  />
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700"
                size="lg"
              >
                {isLogin ? "Sign In" : "Sign Up"}
              </Button>
            </form>

            {!isLogin && (
              <>
                {/* Divider */}
                <div className="flex items-center my-6">
                  <div className="flex-1 border-t border-gray-300"></div>
                  <span className="px-4 text-sm text-gray-500">
                    OR CONTINUE WITH
                  </span>
                  <div className="flex-1 border-t border-gray-300"></div>
                </div>

                {/* Social Sign Up */}
                <div className="space-y-3">
                  <Button variant="outline" className="w-full" size="lg">
                    <span className="mr-2">X</span>
                    Sign Up with Google
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    <span className="mr-2">X</span>
                    Sign Up with Facebook
                  </Button>
                </div>
              </>
            )}

            {/* Become a Guide Section */}
            <Card className="mt-8 bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">
                    Ready to Share Your Local Expertise?
                  </h3>
                  <p className="text-blue-700 text-sm mb-4">
                    Become a Local Tour Guide and connect with travelers seeking
                    unique UK experiences.
                  </p>
                  <Button
                    variant="outline"
                    className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                    asChild
                  >
                    <Link to="/become-guide">Become a Guide</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SignupPage;
