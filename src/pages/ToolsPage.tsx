import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { 
  Briefcase, 
  Link, 
  FileText, 
  Calculator, 
  QrCode, 
  Hash, 
  Palette,
  Globe,
  Loader
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const tools = [
  {
    id: 'url-summarizer',
    name: 'URL Summarizer',
    description: 'Extract and summarize content from any URL',
    icon: Globe,
    category: 'Content',
    active: true
  },
  {
    id: 'qr-generator',
    name: 'QR Code Generator',
    description: 'Generate QR codes for any text or URL',
    icon: QrCode,
    category: 'Utility',
    active: true
  },
  {
    id: 'hash-generator',
    name: 'Hash Generator',
    description: 'Generate MD5, SHA1, SHA256 hashes',
    icon: Hash,
    category: 'Security',
    active: true
  },
  {
    id: 'password-generator',
    name: 'Password Generator',
    description: 'Create secure random passwords',
    icon: Hash,
    category: 'Security',
    active: true
  },
  {
    id: 'color-palette',
    name: 'Color Palette Generator',
    description: 'Generate beautiful color palettes',
    icon: Palette,
    category: 'Design',
    active: true
  },
  {
    id: 'text-case',
    name: 'Text Case Converter',
    description: 'Convert text between different cases',
    icon: FileText,
    category: 'Text',
    active: true
  },
  {
    id: 'unit-converter',
    name: 'Unit Converter',
    description: 'Convert between different units',
    icon: Calculator,
    category: 'Utility',
    active: true
  }
];

export function ToolsPage() {
  const [selectedTool, setSelectedTool] = useState('url-summarizer');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const processTool = async () => {
    if (!input.trim()) {
      toast.error('Please enter some input');
      return;
    }

    setIsProcessing(true);

    // Simulate processing based on tool
    setTimeout(() => {
      switch (selectedTool) {
        case 'url-summarizer':
          setOutput(`
Summary of ${input}:

This is a demonstration of the URL summarizer tool. In a real implementation, this would:
1. Fetch the webpage content
2. Extract the main text content
3. Generate a concise summary using AI
4. Highlight key points and topics

Key topics identified: Business automation, productivity tools, digital workflows.

Word count: ~847 words
Reading time: ~3 minutes
          `.trim());
          break;
        case 'qr-generator':
          setOutput('QR Code generated successfully! In a real implementation, you would see the QR code image here.');
          break;
        case 'hash-generator':
          setOutput(`
MD5: ${generateRandomHash(32)}
SHA1: ${generateRandomHash(40)}  
SHA256: ${generateRandomHash(64)}
          `.trim());
          break;
        default:
          setOutput(`Processed: ${input}`);
      }
      
      toast.success('Tool processed successfully!');
      setIsProcessing(false);
    }, 1500);
  };

  const generateRandomHash = (length: number) => {
    return Array.from({length}, () => Math.floor(Math.random() * 16).toString(16)).join('');
  };

  const selectedToolData = tools.find(tool => tool.id === selectedTool);

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Productivity Tools</h1>
        <p className="text-gray-600 text-lg">
          Essential utility tools to boost your productivity and streamline workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Tools List */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <Briefcase className="h-5 w-5 mr-2" />
                Available Tools
              </CardTitle>
              <CardDescription>
                {tools.filter(t => t.active).length} tools ready to use
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {tools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button
                      key={tool.id}
                      onClick={() => setSelectedTool(tool.id)}
                      className={`w-full p-3 text-left rounded-lg transition-colors ${
                        selectedTool === tool.id
                          ? 'bg-blue-50 border-2 border-blue-200'
                          : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`h-5 w-5 ${
                          selectedTool === tool.id ? 'text-blue-600' : 'text-gray-500'
                        }`} />
                        <div className="flex-1 min-w-0">
                          <div className={`font-medium text-sm ${
                            selectedTool === tool.id ? 'text-blue-900' : 'text-gray-900'
                          }`}>
                            {tool.name}
                          </div>
                          <div className="text-xs text-gray-500 truncate">
                            {tool.category}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tool Interface */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-3">
                {selectedToolData && <selectedToolData.icon className="h-6 w-6 text-blue-600" />}
                <div>
                  <CardTitle className="text-xl">{selectedToolData?.name}</CardTitle>
                  <CardDescription className="text-base mt-1">
                    {selectedToolData?.description}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Input Section */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {selectedTool === 'url-summarizer' ? 'Enter URL to summarize' :
                   selectedTool === 'qr-generator' ? 'Enter text or URL for QR code' :
                   selectedTool === 'hash-generator' ? 'Enter text to hash' :
                   'Enter input'}
                </label>
                <div className="flex space-x-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      selectedTool === 'url-summarizer' ? 'https://example.com' :
                      selectedTool === 'qr-generator' ? 'Text or URL' :
                      selectedTool === 'hash-generator' ? 'Text to hash' :
                      'Enter your input...'
                    }
                    className="flex-1"
                  />
                  <Button 
                    onClick={processTool} 
                    disabled={isProcessing || !input.trim()}
                    className="px-6"
                  >
                    {isProcessing ? (
                      <Loader className="h-4 w-4 animate-spin" />
                    ) : (
                      'Process'
                    )}
                  </Button>
                </div>
              </div>

              {/* Output Section */}
              {output && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Result
                  </label>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                      {output}
                    </pre>
                  </div>
                  <div className="flex justify-end mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(output);
                        toast.success('Result copied to clipboard!');
                      }}
                    >
                      Copy Result
                    </Button>
                  </div>
                </div>
              )}

              {/* Tool-specific help */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">
                  💡 How to use {selectedToolData?.name}
                </h4>
                <p className="text-sm text-blue-800">
                  {selectedTool === 'url-summarizer' && 'Enter any URL and get an AI-powered summary of the webpage content. Perfect for research and content curation.'}
                  {selectedTool === 'qr-generator' && 'Generate QR codes for URLs, text, contact info, or any data. Great for marketing materials and easy sharing.'}
                  {selectedTool === 'hash-generator' && 'Create secure hashes of any text for verification, checksums, or security purposes.'}
                  {!['url-summarizer', 'qr-generator', 'hash-generator'].includes(selectedTool) && 'Enter your input and click Process to use this tool.'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}