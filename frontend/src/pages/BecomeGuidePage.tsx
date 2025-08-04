import  { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Upload,
 
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const BecomeGuidePage = () => {
  const [selectedTourTypes, setSelectedTourTypes] = useState<string[]>([]);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const tourTypes = [
    "History & Heritage",
    "Nature & Outdoors",
    "Food & Drink",
    "Art & Culture",
    "Photography",
    "Local Life & Customs",
  ];

  const handleTourTypeToggle = (type: string) => {
    setSelectedTourTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Become a Guide
            </h1>
            <p className="text-gray-600">
              Share your local expertise and connect with travelers seeking
              authentic experiences
            </p>
          </div>

          <form className="space-y-8">
            {/* Personal Details */}
            <Card>
              <CardContent className="p-6">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2">
                    Personal Details
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Tell us about yourself and how travelers can contact you.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Full Name
                    </label>
                    <Input placeholder="Enter your full name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <Input type="email" placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <Input placeholder="+44 7911 123456" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      City/Town
                    </label>
                    <Input placeholder="e.g., London, Edinburgh" />
                  </div>
                </div>

                {/* Profile Photo */}
                <div className="mt-6">
                  <label className="block text-sm font-medium mb-2">
                    Profile Photo
                  </label>
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src="/placeholder-user.jpg" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant="outline" size="sm">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Photo
                      </Button>
                      <p className="text-xs text-gray-500 mt-1">
                        Recommended: Square image, 400x400px or larger
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tour Preferences */}
            <Card>
              <CardContent className="p-6">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2">
                    Tour Preferences
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Select the types of tours you specialize in and your
                    operating regions.
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-3">
                      Tour Types Offered
                    </label>
                    <div className="grid md:grid-cols-2 gap-3">
                      {tourTypes.map((type) => (
                        <div key={type} className="flex items-center space-x-2">
                          <Checkbox
                            id={type}
                            checked={selectedTourTypes.includes(type)}
                            onCheckedChange={() => handleTourTypeToggle(type)}
                          />
                          <label htmlFor={type} className="text-sm">
                            {type}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Regions of Operation
                    </label>
                    <Textarea
                      placeholder="e.g., Greater London, Scottish Highlands, Cornwall"
                      className="min-h-[100px]"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Your Expertise */}
            <Card>
              <CardContent className="p-6">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2">Your Expertise</h2>
                  <p className="text-gray-600 text-sm">
                    Describe what makes your tours unique and your experience as
                    a guide.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Experience Description
                  </label>
                  <Textarea
                    placeholder="Tell us about your passions, local knowledge, and any guiding experience you have. What unique stories do you share?"
                    className="min-h-[120px]"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Terms and Conditions */}
            <Card>
              <CardContent className="p-6">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2">
                    Terms and Conditions
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Please read and agree to our guide terms and conditions.
                  </p>
                </div>

                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={agreeToTerms}
                    onCheckedChange={(checked) =>
                      setAgreeToTerms(checked as boolean)
                    }
                  />
                  <label htmlFor="terms" className="text-sm text-gray-600">
                    I agree to the Local Tour Guide Terms of Service and Privacy
                    Policy regarding guide applications.
                  </label>
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="text-center">
              <Button
                type="submit"
                size="lg"
                className="bg-green-600 hover:bg-green-700 px-8"
              >
                Submit Application
              </Button>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BecomeGuidePage;
