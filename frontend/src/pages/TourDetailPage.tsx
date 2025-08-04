import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { Star, CheckCircle, ChevronDown, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getTourById } from "@/data/tours";

export default function TourDetailPage() {
  const { id } = useParams();
  const [expandedItinerary, setExpandedItinerary] = useState<number | null>(
    null
  );

  // Get tour data based on ID from URL
  const tourData = getTourById(Number(id));

  // Redirect to tours page if tour not found
  if (!tourData) {
    return <Navigate to="/tours" replace />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-gray-900">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/tours" className="hover:text-gray-900">
            Tours
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{tourData.title}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <img
                src={tourData.image}
                alt={tourData.title}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>

            {/* Tour Info */}
            <div className="mb-8">
              <div className="flex items-center gap-6 text-lg mb-4">
                <div className="flex items-center">
                  <span className="text-3xl font-bold text-teal-600">
                    £{tourData.price}
                  </span>
                  <span className="text-gray-600 ml-1">per person</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
                  <span className="font-medium">{tourData.rating}/5</span>
                  <span className="text-gray-600 ml-1">
                    ({tourData.totalReviews} reviews)
                  </span>
                </div>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {tourData.title}
              </h1>
              <p className="text-gray-600 mb-6">{tourData.description}</p>

              {/* Highlights */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Highlights</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {tourData.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Itinerary */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Itinerary</h3>
                <div className="space-y-3">
                  {tourData.itinerary.map((item, index) => (
                    <div key={index} className="border rounded-lg">
                      <button
                        onClick={() =>
                          setExpandedItinerary(
                            expandedItinerary === index ? null : index
                          )
                        }
                        className="w-full p-4 flex items-center justify-between hover:bg-gray-50"
                      >
                        <h3 className="font-semibold text-left">
                          {item.title}
                        </h3>
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            expandedItinerary === index ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {expandedItinerary === index && (
                        <div className="px-4 pb-4">
                          <p className="text-gray-600">{item.description}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Reviews</h3>
                <div className="space-y-4">
                  {tourData.reviews.map((review) => (
                    <div key={review.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <Avatar className="w-10 h-10 mr-3">
                            <AvatarImage src={review.avatar} />
                            <AvatarFallback>
                              {review.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-semibold">{review.name}</h4>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating
                                      ? "fill-yellow-400 text-yellow-400"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">
                          {review.date}
                        </span>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Guide Section */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4">Your Guide</h3>
                <div className="border rounded-lg p-6">
                  <div className="flex items-start">
                    <Avatar className="w-16 h-16 mr-4">
                      <AvatarImage src={tourData.guide.avatar} />
                      <AvatarFallback>
                        {tourData.guide.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold mb-2">
                        {tourData.guide.name}
                      </h4>
                      <div className="flex items-center mb-3">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span>
                          {tourData.guide.rating} ({tourData.guide.totalReviews}{" "}
                          reviews)
                        </span>
                      </div>
                      <p className="text-gray-600 mb-4">{tourData.guide.bio}</p>
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="mr-4">
                          Languages: {tourData.guide.languages.join(", ")}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <Quote className="h-5 w-5 text-gray-400 mb-2" />
                    <p className="text-gray-700 italic">
                      "{tourData.guide.quote}"
                    </p>
                  </div>
                </div>
              </div>

              {/* What's Included/Not Included */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-green-700">
                    What's Included
                  </h3>
                  <ul className="space-y-2">
                    {tourData.included.map((item, index) => (
                      <li key={index} className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-red-700">
                    Not Included
                  </h3>
                  <ul className="space-y-2">
                    {tourData.notIncluded.map((item, index) => (
                      <li key={index} className="flex items-center">
                        <div className="h-4 w-4 border-2 border-red-300 rounded-full mr-2" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Meeting Point & Cancellation */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Meeting Point</h3>
                  <p className="text-gray-600">{tourData.meetingPoint}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">
                    Cancellation Policy
                  </h3>
                  <p className="text-gray-600">{tourData.cancellationPolicy}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="border rounded-lg p-6 bg-white shadow-lg">
                <h3 className="text-xl font-semibold mb-4">Book This Tour</h3>

                {/* Date Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Date</label>
                  <Input type="date" />
                </div>

                {/* Number of Participants */}
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">
                    Number of Participants
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max={tourData.maxGuests}
                    defaultValue="2"
                  />
                </div>

                {/* Price Breakdown */}
                <div className="border-t pt-4 mb-4">
                  <div className="flex justify-between mb-2">
                    <span>Price per person</span>
                    <span>£{tourData.price}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span>2 participants</span>
                    <span>£{tourData.price * 2}</span>
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>£{tourData.price * 2}</span>
                    </div>
                  </div>
                </div>

                {/* Book Button */}
                <Button className="w-full bg-teal-600 hover:bg-teal-700 mb-4">
                  <Link to={`/booking/${tourData.id}`}>Book Now</Link>
                </Button>

                {/* Contact Guide */}
                <Button variant="outline" className="w-full">
                  Contact Guide
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Customize & Book Your Tour */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">
            Customize & Book Your Tour
          </h2>
          <p className="text-gray-600 mb-6">
            Tailor your "{tourData.title}" experience to your preferences.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Preferred Date:
              </label>
              <Input type="date" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Number of Participants:
              </label>
              <Input
                type="number"
                defaultValue="2"
                min="1"
                max={tourData.maxGuests}
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium mb-2">
              Special Requests/Interests:
            </label>
            <Textarea
              placeholder="E.g., specific historical periods, dietary needs, photography stops..."
              className="min-h-[100px]"
            />
          </div>
          <div className="mt-6">
            <Button className="bg-teal-600 hover:bg-teal-700">
              <Link to={`/booking/${tourData.id}`}>Proceed to Booking</Link>
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
