import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  Bot, 
  Briefcase, 
  DollarSign, 
  GitBranch, 
  Settings, 
  ShoppingBag, 
  TreePine,
  TrendingUp,
  Users,
  Zap,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const modules = [
  {
    title: 'Automation Services',
    description: 'Book and manage custom automation services',
    icon: Settings,
    href: '/automation',
    color: 'bg-blue-500',
    stats: '1 Service Available'
  },
  {
    title: 'Workflow Store',
    description: 'Deploy one-click automation workflows',
    icon: GitBranch,
    href: '/workflows',
    color: 'bg-teal-500',
    stats: '1 Workflow Ready'
  },
  {
    title: 'Digital Marketplace',
    description: 'Download and sell digital assets',
    icon: ShoppingBag,
    href: '/marketplace',
    color: 'bg-orange-500',
    stats: '1 Asset Listed'
  },
  {
    title: 'AI Agents',
    description: 'Intelligent task automation agents',
    icon: Bot,
    href: '/agents',
    color: 'bg-purple-500',
    stats: '1 Agent Active'
  },
  {
    title: 'Affiliate Hub',
    description: 'Track campaigns and generate links',
    icon: DollarSign,
    href: '/affiliate',
    color: 'bg-green-500',
    stats: '0 Clicks Today'
  },
  {
    title: 'Decision Guides',
    description: 'Interactive decision tree builders',
    icon: TreePine,
    href: '/guides',
    color: 'bg-indigo-500',
    stats: '1 Guide Published'
  },
  {
    title: 'Productivity Tools',
    description: 'Essential utility tools collection',
    icon: Briefcase,
    href: '/tools',
    color: 'bg-pink-500',
    stats: '7 Tools Available'
  }
];

const quickStats = [
  { label: 'Total Revenue', value: '$0.00', icon: DollarSign, color: 'text-green-600' },
  { label: 'Active Users', value: '1', icon: Users, color: 'text-blue-600' },
  { label: 'Modules Active', value: '7', icon: Zap, color: 'text-orange-600' },
  { label: 'Growth Rate', value: '+100%', icon: TrendingUp, color: 'text-teal-600' }
];

export function DashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to Your Intelligence Platform
        </h1>
        <p className="text-gray-600 text-lg">
          Manage all 7 modules from your unified dashboard. Start exploring the power of automation.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat) => {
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

      {/* Modules Grid */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Platform Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Card key={module.title} className="hover-lift group">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${module.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {module.stats}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{module.title}</CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link to={module.href}>
                    <Button className="w-full group-hover:bg-gray-900 transition-colors">
                      Explore Module
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Getting Started */}
      <Card className="bg-gradient-to-r from-blue-50 to-teal-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-xl text-blue-900">🚀 Getting Started</CardTitle>
          <CardDescription className="text-blue-700">
            Complete these steps to unlock the full potential of your platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
              <div>
                <p className="font-medium text-blue-900">Try a Workflow</p>
                <p className="text-sm text-blue-700">Run your first automation workflow</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
              <div>
                <p className="font-medium text-blue-900">Download an Asset</p>
                <p className="text-sm text-blue-700">Get your first digital resource</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
              <div>
                <p className="font-medium text-blue-900">Chat with AI</p>
                <p className="text-sm text-blue-700">Test an intelligent agent</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}