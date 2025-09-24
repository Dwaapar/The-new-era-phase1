import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { GitBranch, Play, Download, Star, Users, Zap } from 'lucide-react';
import { toast } from 'react-hot-toast';

const demoWorkflow = {
  id: 'demo-weather-workflow',
  name: 'Daily Weather Automation',
  description: 'Automatically fetch weather data for your location and send a formatted summary to your email every morning.',
  config: {
    nodes: [
      { id: 'start', type: 'trigger', label: 'Daily 8 AM Trigger' },
      { id: 'weather', type: 'api', label: 'Fetch Weather Data' },
      { id: 'format', type: 'transform', label: 'Format Summary' },
      { id: 'email', type: 'action', label: 'Send Email' }
    ],
    edges: [
      { from: 'start', to: 'weather' },
      { from: 'weather', to: 'format' },
      { from: 'format', to: 'email' }
    ]
  },
  published: true,
  price_cents: 0, // Free workflow
  rating: 4.8,
  downloads: 1247,
  category: 'Productivity'
};

export function WorkflowsPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);

  const handleRunWorkflow = async () => {
    setIsRunning(true);
    
    // Simulate workflow execution
    setTimeout(() => {
      toast.success('Workflow executed successfully! Check your email for results.');
      setIsRunning(false);
    }, 2000);
  };

  const handleDeployWorkflow = async () => {
    setIsDeploying(true);
    
    // Simulate deployment process
    setTimeout(() => {
      toast.success('Workflow deployed to your automation pipeline!');
      setIsDeploying(false);
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Workflow Store</h1>
        <p className="text-gray-600 text-lg">
          Discover and deploy pre-built automation workflows with one click.
        </p>
      </div>

      {/* Featured Workflow */}
      <Card className="hover-lift bg-gradient-to-r from-blue-50 to-teal-50 border-blue-200">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg flex items-center justify-center">
                <GitBranch className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl text-blue-900">{demoWorkflow.name}</CardTitle>
                <CardDescription className="text-blue-700 text-lg mt-2">
                  {demoWorkflow.description}
                </CardDescription>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">FREE</div>
              <div className="text-sm text-blue-600">{demoWorkflow.category}</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Workflow Stats */}
            <div className="space-y-4">
              <h3 className="font-semibold text-blue-900">Workflow Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-blue-800">Rating</span>
                  </div>
                  <span className="font-medium text-blue-900">{demoWorkflow.rating}/5</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span className="text-sm text-blue-800">Downloads</span>
                  </div>
                  <span className="font-medium text-blue-900">{demoWorkflow.downloads.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Zap className="h-4 w-4 text-orange-500" />
                    <span className="text-sm text-blue-800">Nodes</span>
                  </div>
                  <span className="font-medium text-blue-900">{demoWorkflow.config.nodes.length}</span>
                </div>
              </div>
            </div>

            {/* Workflow Visualization */}
            <div className="lg:col-span-2">
              <h3 className="font-semibold text-blue-900 mb-4">Workflow Steps</h3>
              <div className="space-y-3">
                {demoWorkflow.config.nodes.map((node, index) => (
                  <div key={node.id} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white border-2 border-blue-300 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">
                      {index + 1}
                    </div>
                    <div className="flex-1 bg-white p-3 rounded-lg border border-blue-200">
                      <div className="font-medium text-blue-900">{node.label}</div>
                      <div className="text-sm text-blue-600 capitalize">{node.type}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-blue-200">
            <Button onClick={handleRunWorkflow} disabled={isRunning} className="bg-blue-600 hover:bg-blue-700">
              <Play className="h-4 w-4 mr-2" />
              {isRunning ? 'Running...' : 'Test Run'}
            </Button>
            <Button onClick={handleDeployWorkflow} disabled={isDeploying} variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50">
              <Download className="h-4 w-4 mr-2" />
              {isDeploying ? 'Deploying...' : 'Deploy to Pipeline'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* How It Works */}
      <Card>
        <CardHeader>
          <CardTitle>How Workflows Work</CardTitle>
          <CardDescription>
            Understanding the workflow deployment process
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <GitBranch className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold">Browse & Select</h3>
              <p className="text-sm text-gray-600">Choose from pre-built workflows or create your own</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto">
                <Download className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="font-semibold">One-Click Deploy</h3>
              <p className="text-sm text-gray-600">Deploy directly to your automation pipeline</p>
            </div>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                <Zap className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-semibold">Automatic Execution</h3>
              <p className="text-sm text-gray-600">Workflows run automatically based on triggers</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}