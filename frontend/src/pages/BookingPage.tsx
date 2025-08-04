import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Clock,
  Users,
  MapPin,
  CreditCard,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getTourById } from "@/data/tours";

const BookingPage = () => {
  const { id } = useParams();
  const [selectedDate, setSelectedDate] = useState("2025-08-04");
  const [participants, setParticipants] = useState(2);
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvc, setCvc] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  // Get tour data based on ID from URL
  const tourData = getTourById(Number(id));

  // Redirect to tours page if tour not found
  if (!tourData) {
    return <Navigate to="/tours" replace />;
  }

  const calendarDays = [
    // August 2025 calendar data
    { date: "2025-08-01", day: 1, available: true },
    { date: "2025-08-02", day: 2, available: true },
    { date: "2025-08-03", day: 3, available: true },
    { date: "2025-08-04", day: 4, available: true, selected: true },
    { date: "2025-08-05", day: 5, available: true },
    { date: "2025-08-06", day: 6, available: true },
    { date: "2025-08-07", day: 7, available: true },
    { date: "2025-08-08", day: 8, available: true },
    { date: "2025-08-09", day: 9, available: true },
    { date: "2025-08-10", day: 10, available: true },
    { date: "2025-08-11", day: 11, available: true },
    { date: "2025-08-12", day: 12, available: true },
    { date: "2025-08-13", day: 13, available: true },
    { date: "2025-08-14", day: 14, available: true },
    { date: "2025-08-15", day: 15, available: true },
    { date: "2025-08-16", day: 16, available: true },
    { date: "2025-08-17", day: 17, available: true },
    { date: "2025-08-18", day: 18, available: true },
    { date: "2025-08-19", day: 19, available: true },
    { date: "2025-08-20", day: 20, available: true },
    { date: "2025-08-21", day: 21, available: true },
    { date: "2025-08-22", day: 22, available: true },
    { date: "2025-08-23", day: 23, available: true },
    { date: "2025-08-24", day: 24, available: true },
    { date: "2025-08-25", day: 25, available: true },
    { date: "2025-08-26", day: 26, available: true },
    { date: "2025-08-27", day: 27, available: true },
    { date: "2025-08-28", day: 28, available: true },
    { date: "2025-08-29", day: 29, available: true },
    { date: "2025-08-30", day: 30, available: true },
    { date: "2025-08-31", day: 31, available: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Complete Your Booking
            </h1>
            <p className="text-gray-600">
              Secure your spot for the {tourData.title}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Booking Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Tour Overview */}
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Tour Overview</h2>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start space-x-4">
                    <img
                      src={tourData.image}
                      alt={tourData.title}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">
                        {tourData.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {tourData.description}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{tourData.duration}</span>
                        </div>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          <span>Max {tourData.maxGuests} people</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{tourData.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Date Selection */}
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Select Date</h2>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">August 2025</h3>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        ‹
                      </Button>
                      <Button variant="outline" size="sm">
                        ›
                      </Button>
                    </div>
                  </div>

                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 gap-1 mb-4">
                    {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                      <div
                        key={day}
                        className="text-center text-sm font-medium text-gray-500 p-2"
                      >
                        {day}
                      </div>
                    ))}
                    {calendarDays.map((day) => (
                      <button
                        key={day.date}
                        onClick={() => setSelectedDate(day.date)}
                        className={`p-2 text-sm rounded hover:bg-gray-100 ${
                          day.selected
                            ? "bg-teal-500 text-white hover:bg-teal-600"
                            : "text-gray-700"
                        }`}
                      >
                        {day.day}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Payment Information */}
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Payment Information</h2>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Card Number
                    </label>
                    <Input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Expiration Date
                      </label>
                      <Input
                        type="text"
                        placeholder="MM/YY"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        CVC
                      </label>
                      <Input
                        type="text"
                        placeholder="123"
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-8 h-6 bg-blue-500 rounded flex items-center justify-center">
                      <CreditCard className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-sm text-gray-600">
                      Secure payment powered by Stripe
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      checked={agreeToTerms}
                      onCheckedChange={(checked) =>
                        setAgreeToTerms(checked as boolean)
                      }
                    />
                    <label htmlFor="terms" className="text-sm text-gray-600">
                      I agree to the{" "}
                      <Link to="/terms" className="text-blue-600 underline">
                        terms and conditions
                      </Link>{" "}
                      and{" "}
                      <Link to="/privacy" className="text-blue-600 underline">
                        privacy policy
                      </Link>
                    </label>
                  </div>

                  <Button
                    className="w-full bg-teal-600 hover:bg-teal-700"
                    size="lg"
                    disabled={!agreeToTerms}
                  >
                    Confirm Booking
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <h2 className="text-xl font-semibold">Booking Summary</h2>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Tour Price (per person)</span>
                      <span>£{tourData.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Number of Participants</span>
                      <span>{participants}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Date</span>
                      <span>August 4, 2025</span>
                    </div>
                  </div>

                  <div className="border-t pt-4 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-bold">Total Cost:</span>
                      <span className="text-2xl font-bold text-teal-600">
                        £{tourData.price * participants}.00
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookingPage;
