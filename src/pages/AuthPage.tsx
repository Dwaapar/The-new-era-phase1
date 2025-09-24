import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Zap, Mail, User, Lock } from 'lucide-react';
import { toast } from 'react-hot-toast';

export function AuthPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        navigate('/dashboard');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const validateForm = () => {
    if (isSignUp) {
      if (!username.trim()) {
        toast.error('Username is required');
        return false;
      }
      if (username.length < 3) {
        toast.error('Username must be at least 3 characters');
        return false;
      }
      if (!agreedToTerms) {
        toast.error('Please agree to the Terms & Privacy Policy');
        return false;
      }
    }
    
    if (!email.trim()) {
      toast.error('Email is required');
      return false;
    }
    
    if (!password.trim()) {
      toast.error('Password is required');
      return false;
    }
    
    if (password.length < 10) {
      toast.error('Password must be at least 10 characters');
      return false;
    }
    
    return true;
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              username: username,
              full_name: username
            }
          }
        });
        if (error) throw error;
        toast.success('Account created! Please check your email for verification.');
      } else {
        // Try to sign in with email first, then username if that fails
        let { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        
        // If email login fails and the input looks like a username, try username login
        if (error && !email.includes('@')) {
          // This is a simplified approach - in production you'd want a proper username lookup
          toast.error('Please use your email address to sign in');
          setLoading(false);
          return;
        }
        
        if (error) throw error;
        toast.success('Welcome back!');
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="glass rounded-xl2 shadow-glow border-white/10">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo to-violet rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-white font-display">
              Welcome to Findawise
            </CardTitle>
            <CardDescription className="text-mist">
              Your complete automation & intelligence platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAuth} className="space-y-4">
              {isSignUp && (
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-white mb-2">
                    Username
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-mist" />
                    <Input
                      id="username"
                      type="text"
                      placeholder="Enter your username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="pl-10 bg-slate/50 border-white/20 text-white placeholder:text-mist"
                      required={isSignUp}
                    />
                  </div>
                </div>
              )}
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                  {isSignUp ? 'Email address' : 'Email or Username'}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-mist" />
                  <Input
                    id="email"
                    type={isSignUp ? "email" : "text"}
                    placeholder={isSignUp ? "Enter your email" : "Enter your email or username"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 bg-slate/50 border-white/20 text-white placeholder:text-mist"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-mist" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password (min 10 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 bg-slate/50 border-white/20 text-white placeholder:text-mist"
                    required
                  />
                </div>
              </div>

              {isSignUp && (
                <div className="flex items-start space-x-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 text-indigo focus:ring-indigo border-white/20 rounded"
                    required
                  />
                  <label htmlFor="terms" className="text-sm text-mist">
                    I agree to the{' '}
                    <a href="/legal/terms" className="text-indigo hover:text-violet underline">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="/legal/privacy" className="text-indigo hover:text-violet underline">
                      Privacy Policy
                    </a>
                  </label>
                </div>
              )}
              
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-indigo to-violet hover:from-violet hover:to-indigo" 
                disabled={loading} 
                size="lg"
              >
                {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
              </Button>
            </form>

            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setUsername('');
                  setEmail('');
                  setPassword('');
                  setAgreedToTerms(false);
                }}
                className="text-sm text-indigo hover:text-violet transition-colors"
              >
                {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
              </button>
            </div>

            {!isSignUp && (
              <div className="mt-2 text-center">
                <a href="/reset" className="text-sm text-mist hover:text-white transition-colors">
                  Forgot password?
                </a>
              </div>
            )}

            <div className="mt-6 text-center">
              <p className="text-sm text-mist">
                {isSignUp ? 'No credit card. Free to start.' : 'Access all 7 modules with a single account'}
              </p>
              {isSignUp && (
                <div className="flex flex-wrap justify-center gap-2 mt-2 text-xs text-mist">
                  <span>• Automation</span>
                  <span>• Workflows</span>
                  <span>• Marketplace</span>
                  <span>• AI Agents</span>
                  <span>• Affiliate</span>
                  <span>• Guides</span>
                  <span>• Tools</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}