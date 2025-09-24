import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { DollarSign, Link, TrendingUp, Users, Copy, ExternalLink, BarChart } from 'lucide-react';
import { toast } from 'react-hot-toast';

const demoLink = {
  id: 'demo-affiliate-link',
  code: 'BUSINESS-TOOLS-2024',
  target_url: 'https://example.com/business-tools',
  title: 'Ultimate Business Tools Suite',
  description: 'Complete toolkit for entrepreneurs and small businesses',
  click_count: 47,
  conversion_rate: 12.8,
  earnings: 234.56
};

export function AffiliatePage() {
  const [newUrl, setNewUrl] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');

  const generateAffiliateLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl || !newTitle) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsGenerating(true);
    
    // Simulate link generation
    setTimeout(() => {
      const code = newTitle.toUpperCase().replace(/\s+/g, '-').slice(0, 20);
      const affiliateUrl = `https://findawise.com/go/${code}`;
      setGeneratedLink(affiliateUrl);
      toast.success('Affiliate link generated successfully!');
      setIsGenerating(false);
      setNewUrl('');
      setNewTitle('');
    }, 1000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Link copied to clipboard!');
  };

  const stats = [
    { label: 'Total Clicks', value: demoLink.click_count, icon: Users, color: 'text-blue-600' },
    { label: 'Conversion Rate', value: `${demoLink.conversion_rate}%`, icon: TrendingUp, color: 'text-green-600' },
    { label: 'Total Earnings', value: `$${demoLink.earnings}`, icon: DollarSign, color: 'text-orange-600' },
    { label: 'Active Links', value: '3', icon: Link, color: 'text-purple-600' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Affiliate Hub</h1>
        <p className="text-gray-600 text-lg">
          Generate tracked affiliate links and monitor your campaign performance.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Link Generator */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Link className="h-5 w-5 mr-2" />
              Generate Affiliate Link
            </CardTitle>
            <CardDescription>
              Create tracked links for your affiliate campaigns
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={generateAffiliateLink} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target URL
                </label>
                <Input
                  type="url"
                  placeholder="https://example.com/product"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Title
                </label>
                <Input
                  type="text"
                  placeholder="My Product Campaign"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" disabled={isGenerating} className="w-full">
                {isGenerating ? 'Generating...' : 'Generate Affiliate Link'}
              </Button>
            </form>

            {generatedLink && (
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-medium text-green-900 mb-2">Link Generated!</h4>
                <div className="flex items-center space-x-2">
                  <Input value={generatedLink} readOnly className="flex-1" />
                  <Button 
                    onClick={() => copyToClipboard(generatedLink)}
                    variant="outline"
                    size="sm"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Active Campaigns */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart className="h-5 w-5 mr-2" />
              Active Campaign
            </CardTitle>
            <CardDescription>
              Monitor your top performing affiliate link
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-gray-900">{demoLink.title}</h3>
                    <p className="text-sm text-gray-600">{demoLink.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">${demoLink.earnings}</div>
                    <div className="text-xs text-gray-500">Earned</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Affiliate Code:</span>
                    <code className="bg-gray-100 px-2 py-1 rounded text-xs">{demoLink.code}</code>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Clicks:</span>
                    <span className="font-medium">{demoLink.click_count}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Conversion Rate:</span>
                    <span className="font-medium text-green-600">{demoLink.conversion_rate}%</span>
                  </div>
                </div>

                <div className="flex space-x-2 mt-4 pt-4 border-t border-gray-100">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => copyToClipboard(`https://findawise.com/go/${demoLink.code}`)}
                  >
                    <Copy className="h-3 w-3 mr-1" />
                    Copy Link
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(demoLink.target_url, '_blank')}
                  >
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Chart Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Analytics</CardTitle>
          <CardDescription>
            Track your affiliate campaign performance over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <BarChart className="h-12 w-12 mx-auto mb-4" />
              <p>Analytics chart would display here</p>
              <p className="text-sm">Showing clicks, conversions, and earnings trends</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}