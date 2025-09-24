import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TreePine, ArrowRight, RotateCcw, Share, Eye } from 'lucide-react';
import { toast } from 'react-hot-toast';

type DecisionNode = {
  id: string;
  question: string;
  type: 'decision' | 'result';
  options?: { text: string; next: string }[];
  result?: string;
  description?: string;
};

const demoGuide = {
  id: 'demo-business-structure-guide',
  title: 'Choose Your Business Structure',
  description: 'Interactive guide to help you decide between LLC, Corporation, Partnership, or Sole Proprietorship for your new business.',
  slug: 'choose-business-structure',
  view_count: 324,
  tree: {
    start: {
      id: 'start',
      type: 'decision',
      question: 'Are you planning to have business partners or co-owners?',
      options: [
        { text: 'Yes, I will have partners', next: 'partners' },
        { text: 'No, just me', next: 'solo' }
      ]
    } as DecisionNode,
    partners: {
      id: 'partners',
      type: 'decision',
      question: 'What type of partnership structure do you prefer?',
      options: [
        { text: 'Equal partnership with shared liability', next: 'general_partnership' },
        { text: 'Limited liability for all partners', next: 'llc_partnership' },
        { text: 'Corporate structure with shareholders', next: 'corporation' }
      ]
    } as DecisionNode,
    solo: {
      id: 'solo',
      type: 'decision',
      question: 'Do you want personal liability protection?',
      options: [
        { text: 'Yes, protect my personal assets', next: 'single_llc' },
        { text: 'No, simple structure is fine', next: 'sole_proprietorship' }
      ]
    } as DecisionNode,
    general_partnership: {
      id: 'general_partnership',
      type: 'result',
      result: 'General Partnership',
      description: 'A General Partnership is suitable for your situation. Partners share profits, losses, and management responsibilities equally. However, all partners have unlimited personal liability.'
    } as DecisionNode,
    llc_partnership: {
      id: 'llc_partnership',
      type: 'result',
      result: 'Multi-Member LLC',
      description: 'A Multi-Member LLC is recommended. This structure provides liability protection for all partners while maintaining flexibility in management and profit distribution.'
    } as DecisionNode,
    corporation: {
      id: 'corporation',
      type: 'result',
      result: 'Corporation (C-Corp or S-Corp)',
      description: 'A Corporation structure fits your needs. Consider an S-Corp for pass-through taxation or C-Corp if you plan to reinvest profits or seek investment.'
    } as DecisionNode,
    single_llc: {
      id: 'single_llc',
      type: 'result',
      result: 'Single-Member LLC',
      description: 'A Single-Member LLC is perfect for you. It provides personal liability protection while maintaining simple tax treatment (pass-through taxation).'
    } as DecisionNode,
    sole_proprietorship: {
      id: 'sole_proprietorship',
      type: 'result',
      result: 'Sole Proprietorship',
      description: 'A Sole Proprietorship is the simplest structure for your needs. Easy to set up and manage, though you\'ll have unlimited personal liability.'
    } as DecisionNode
  }
};

export function GuidesPage() {
  const [currentNodeId, setCurrentNodeId] = useState('start');
  const [path, setPath] = useState<string[]>(['start']);
  const [completed, setCompleted] = useState(false);

  const currentNode = demoGuide.tree[currentNodeId as keyof typeof demoGuide.tree];

  const handleChoice = (nextNodeId: string) => {
    setCurrentNodeId(nextNodeId);
    setPath(prev => [...prev, nextNodeId]);
    
    const nextNode = demoGuide.tree[nextNodeId as keyof typeof demoGuide.tree];
    if (nextNode.type === 'result') {
      setCompleted(true);
      toast.success('Guide completed! Here\'s your recommendation.');
    }
  };

  const resetGuide = () => {
    setCurrentNodeId('start');
    setPath(['start']);
    setCompleted(false);
  };

  const shareGuide = () => {
    const url = `${window.location.origin}/guides/${demoGuide.slug}`;
    navigator.clipboard.writeText(url);
    toast.success('Guide link copied to clipboard!');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Interactive Decision Guides</h1>
        <p className="text-gray-600 text-lg">
          Step-by-step guides to help make complex decisions easier.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Guide Info */}
        <div>
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center">
                  <TreePine className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg">{demoGuide.title}</CardTitle>
                  <div className="flex items-center space-x-2 mt-1">
                    <Eye className="h-3 w-3 text-gray-500" />
                    <span className="text-xs text-gray-500">{demoGuide.view_count} views</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">{demoGuide.description}</p>
              
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Progress</h4>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-indigo-500 h-2 rounded-full transition-all"
                      style={{ width: `${(path.length / 4) * 100}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Step {path.length} of ~4
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button onClick={resetGuide} variant="outline" size="sm" className="flex-1">
                    <RotateCcw className="h-3 w-3 mr-1" />
                    Reset
                  </Button>
                  <Button onClick={shareGuide} variant="outline" size="sm" className="flex-1">
                    <Share className="h-3 w-3 mr-1" />
                    Share
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Path History */}
          {path.length > 1 && (
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-sm">Your Path</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {path.slice(0, -1).map((nodeId, index) => {
                    const node = demoGuide.tree[nodeId as keyof typeof demoGuide.tree];
                    const nextNodeId = path[index + 1];
                    const choice = node.options?.find(opt => opt.next === nextNodeId);
                    
                    return (
                      <div key={nodeId} className="text-xs bg-gray-50 p-2 rounded">
                        <div className="font-medium text-gray-700 mb-1">{node.question}</div>
                        {choice && (
                          <div className="text-indigo-600">→ {choice.text}</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Guide Interface */}
        <div className="lg:col-span-2">
          <Card className="h-[500px]">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">
                {completed ? '🎉 Recommendation' : '❓ Decision Point'}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="h-full">
              {currentNode.type === 'decision' ? (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                      {currentNode.question}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {currentNode.options?.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleChoice(option.next)}
                        className="w-full p-4 text-left bg-white border-2 border-gray-200 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-all group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-gray-900 font-medium">{option.text}</span>
                          <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-indigo-500" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <TreePine className="h-8 w-8 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      {currentNode.result}
                    </h2>
                    <p className="text-gray-600">
                      Based on your responses, this is our recommendation for your business.
                    </p>
                  </div>

                  <div className="bg-green-50 p-6 rounded-lg">
                    <p className="text-gray-800 leading-relaxed">
                      {currentNode.description}
                    </p>
                  </div>

                  <div className="flex justify-center space-x-4">
                    <Button onClick={resetGuide} variant="outline">
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Start Over
                    </Button>
                    <Button onClick={shareGuide}>
                      <Share className="h-4 w-4 mr-2" />
                      Share Result
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}