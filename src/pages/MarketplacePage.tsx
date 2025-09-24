import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Download, FileText, Star, Users, Eye } from 'lucide-react';
import { toast } from 'react-hot-toast';

const demoAsset = {
  id: 'demo-business-templates',
  title: 'Ultimate Business Templates Bundle',
  description: 'A comprehensive collection of 50+ professional business templates including contracts, proposals, invoices, and marketing materials.',
  slug: 'ultimate-business-templates-bundle',
  price_cents: 0, // Free for MVP
  file_size: 15.6, // MB
  download_count: 892,
  rating: 4.9,
  category: 'Business',
  format: 'ZIP (PDF, DOCX, XLSX)',
  preview_images: [
    'https://images.pexels.com/photos/4968641/pexels-photo-4968641.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    'https://images.pexels.com/photos/590041/pexels-photo-590041.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  ],
  features: [
    '50+ Professional Templates',
    'Word, Excel & PDF Formats',
    'Fully Customizable',
    'Commercial License Included',
    'Lifetime Updates',
    '24/7 Support'
  ]
};

export function MarketplacePage() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    
    // Simulate download process
    setTimeout(() => {
      toast.success('Download started! Check your downloads folder.');
      setIsDownloading(false);
    }, 1500);
  };

  const handlePreview = () => {
    setShowPreview(true);
    toast.success('Preview opened! This would show sample templates.');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Digital Assets Marketplace</h1>
        <p className="text-gray-600 text-lg">
          Download premium digital resources to accelerate your projects.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Asset Preview */}
        <div className="lg:col-span-2">
          <Card className="hover-lift">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">{demoAsset.title}</CardTitle>
                  <CardDescription className="text-lg mt-2">
                    {demoAsset.description}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">FREE</div>
                  <div className="text-sm text-gray-500">{demoAsset.format}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Preview Images */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Preview</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {demoAsset.preview_images.map((image, index) => (
                      <div key={index} className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
                        <img
                          src={image}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                          onClick={handlePreview}
                        />
                        <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors flex items-center justify-center">
                          <Eye className="h-6 w-6 text-white opacity-0 hover:opacity-100 transition-opacity" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">What's Included</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {demoAsset.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* File Info */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">File Information</h4>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Size:</span>
                      <span className="ml-2 font-medium">{demoAsset.file_size} MB</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Format:</span>
                      <span className="ml-2 font-medium">{demoAsset.format}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">License:</span>
                      <span className="ml-2 font-medium">Commercial</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Download Card */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Download Asset
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Stats */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-gray-600">Rating</span>
                  </div>
                  <span className="font-medium">{demoAsset.rating}/5</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span className="text-sm text-gray-600">Downloads</span>
                  </div>
                  <span className="font-medium">{demoAsset.download_count}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Category</span>
                  </div>
                  <span className="font-medium">{demoAsset.category}</span>
                </div>
              </div>

              <hr />

              {/* Download Button */}
              <Button 
                onClick={handleDownload} 
                disabled={isDownloading} 
                className="w-full"
                size="lg"
              >
                <Download className="h-4 w-4 mr-2" />
                {isDownloading ? 'Preparing Download...' : 'Download Now'}
              </Button>

              <div className="text-xs text-gray-500 text-center">
                By downloading, you agree to our terms of use
              </div>
            </CardContent>
          </Card>

          {/* Additional Info */}
          <Card className="mt-6 bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900">💡 Pro Tip</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-blue-800">
                This bundle includes editable templates that you can customize for your brand. 
                Perfect for agencies, consultants, and small businesses.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}