import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Calendar, Clock, DollarSign, Settings, CheckCircle } from 'lucide-react';
import { toast } from 'react-hot-toast';

const demoService = {
  id: 'demo-automation-service',
  title: 'CSV Data Processing Automation',
  description: 'Upload a CSV file and get it processed with automated cleaning, validation, and formatting. Perfect for data preparation workflows.',
  price_cents: 2500, // $25.00
  duration_minutes: 30,
  features: [
    'Automatic data cleaning and validation',
    'Format standardization',
    'Duplicate removal',
    'Missing value handling',
    'Export in multiple formats (CSV, JSON, Excel)'
  ]
};

export function AutomationPage() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [email, setEmail] = useState('');
  const [requirements, setRequirements] = useState('');
  const [isBooking, setIsBooking] = useState(false);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooking(true);

    // Simulate booking process
    setTimeout(() => {
      toast.success('Service booked successfully! You will receive a confirmation email.');
      setIsBooking(false);
      setSelectedDate('');
      setSelectedTime('');
      setEmail('');
      setRequirements('');
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Custom Automation Services</h1>
        <p className="text-gray-600 text-lg">
          Book professional automation services tailored to your specific needs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Service Details */}
        <div className="lg:col-span-2">
          <Card className="hover-lift">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Settings className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">{demoService.title}</CardTitle>
                    <CardDescription className="text-lg mt-2">
                      {demoService.description}
                    </CardDescription>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center text-2xl font-bold text-green-600">
                    <DollarSign className="h-6 w-6" />
                    {(demoService.price_cents / 100).toFixed(2)}
                  </div>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <Clock className="h-4 w-4 mr-1" />
                    {demoService.duration_minutes} minutes
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">What's Included</h3>
                  <ul className="space-y-2">
                    {demoService.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">How it Works</h4>
                  <ol className="text-sm text-blue-800 space-y-1">
                    <li>1. Book your session using the form</li>
                    <li>2. Upload your CSV file during the session</li>
                    <li>3. Receive processed data within 24 hours</li>
                    <li>4. Get ongoing support for 7 days</li>
                  </ol>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Booking Form */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Book This Service
              </CardTitle>
              <CardDescription>
                Schedule your automation session
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Date
                  </label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Time
                  </label>
                  <Input
                    type="time"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Requirements
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    placeholder="Describe your specific needs..."
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isBooking}>
                  {isBooking ? 'Booking...' : `Book for $${(demoService.price_cents / 100).toFixed(2)}`}
                </Button>
              </form>

              <div className="mt-4 text-xs text-gray-500 text-center">
                Payment will be collected during the session
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}