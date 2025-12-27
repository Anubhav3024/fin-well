import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  User, 
  Palette, 
  DollarSign, 
  LogOut, 
  Save,
  ChevronRight,
  Lock,
  Mail,
  Calendar,
  Users,
  Check
} from 'lucide-react';
import { z } from 'zod';
import { cn } from '@/lib/utils';
import { PrivacyProvider } from '@/hooks/usePrivacy';
import { Sidebar } from '@/components/Sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { currencies } from '@/hooks/useCurrency';

const genderOptions = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

const profileSchema = z.object({
  username: z.string().min(2, 'Username must be at least 2 characters').max(50).optional(),
  full_name: z.string().max(100).optional(),
  age: z.number().min(13).max(120).optional().nullable(),
  gender: z.string().optional().nullable(),
});

const Settings = () => {
  const [activeSection, setActiveSection] = useState('settings');
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [formData, setFormData] = useState({
    username: '',
    full_name: '',
    email: '',
    age: '',
    gender: '',
    currency: 'USD',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const { user, profile, signOut, updateProfile, refreshProfile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (profile) {
      setFormData({
        username: profile.username || '',
        full_name: profile.full_name || '',
        email: profile.email || user?.email || '',
        age: profile.age?.toString() || '',
        gender: profile.gender || '',
        currency: profile.currency || 'USD',
      });
      setTheme((profile.theme as 'light' | 'dark') || 'light');
    }
  }, [profile, user]);

  useEffect(() => {
    // Apply theme
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const updates = {
        username: formData.username || null,
        full_name: formData.full_name || null,
        age: formData.age ? parseInt(formData.age) : null,
        gender: formData.gender || null,
        currency: formData.currency,
        theme: theme,
      };

      const { error } = await updateProfile(updates);
      
      if (error) {
        toast({
          title: 'Error',
          description: 'Failed to update profile. Please try again.',
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Success',
          description: 'Your profile has been updated.',
        });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({
        title: 'Error',
        description: 'New passwords do not match.',
        variant: 'destructive',
      });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast({
        title: 'Error',
        description: 'Password must be at least 6 characters.',
        variant: 'destructive',
      });
      return;
    }

    setSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: passwordData.newPassword,
      });

      if (error) {
        toast({
          title: 'Error',
          description: error.message,
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Success',
          description: 'Your password has been changed.',
        });
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      }
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/auth');
  };

  const handleThemeChange = async (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    await updateProfile({ theme: newTheme });
  };

  return (
    <PrivacyProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
        
        <main className="flex-1 overflow-x-hidden min-w-0">
          <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="pl-12 md:pl-0"
            >
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">Settings</h1>
              <p className="text-sm text-muted-foreground mt-1">Manage your account and preferences</p>
            </motion.div>
          </header>

          <div className="p-4 sm:p-6 lg:p-8 max-w-4xl">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="mb-6 lg:mb-8 h-auto p-1 bg-muted/50 flex-wrap">
                <TabsTrigger value="profile" className="gap-2 data-[state=active]:bg-background text-xs sm:text-sm">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Profile</span>
                </TabsTrigger>
                <TabsTrigger value="preferences" className="gap-2 data-[state=active]:bg-background text-xs sm:text-sm">
                  <Palette className="w-4 h-4" />
                  <span className="hidden sm:inline">Preferences</span>
                </TabsTrigger>
                <TabsTrigger value="security" className="gap-2 data-[state=active]:bg-background text-xs sm:text-sm">
                  <Lock className="w-4 h-4" />
                  <span className="hidden sm:inline">Security</span>
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="bento-item">
                    <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4 sm:mb-6">Personal Information</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="username" className="text-sm">
                          <User className="w-4 h-4 inline mr-2" />
                          Username
                        </Label>
                        <Input
                          id="username"
                          value={formData.username}
                          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                          placeholder="Enter username"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="full_name" className="text-sm">Full Name</Label>
                        <Input
                          id="full_name"
                          value={formData.full_name}
                          onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm">
                          <Mail className="w-4 h-4 inline mr-2" />
                          Email
                        </Label>
                        <Input
                          id="email"
                          value={formData.email}
                          disabled
                          className="bg-muted"
                        />
                        <p className="text-xs text-muted-foreground">Email cannot be changed</p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="age" className="text-sm">
                          <Calendar className="w-4 h-4 inline mr-2" />
                          Age
                        </Label>
                        <Input
                          id="age"
                          type="number"
                          value={formData.age}
                          onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                          placeholder="Enter your age"
                          min={13}
                          max={120}
                        />
                      </div>

                      <div className="space-y-2 sm:col-span-2 md:col-span-1">
                        <Label className="text-sm">
                          <Users className="w-4 h-4 inline mr-2" />
                          Gender
                        </Label>
                        <Select
                          value={formData.gender}
                          onValueChange={(value) => setFormData({ ...formData, gender: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            {genderOptions.map((gender) => (
                              <SelectItem key={gender} value={gender}>
                                {gender}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Button onClick={handleSaveProfile} className="mt-6 gap-2 w-full sm:w-auto" disabled={saving}>
                      <Save className="w-4 h-4" />
                      {saving ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                </motion.div>
              </TabsContent>

              {/* Preferences Tab */}
              <TabsContent value="preferences">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Theme */}
                  <div className="bento-item">
                    <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4 sm:mb-6">
                      <Palette className="w-5 h-5 inline mr-2" />
                      Theme
                    </h3>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <button
                        onClick={() => handleThemeChange('light')}
                        className={cn(
                          'p-3 sm:p-4 rounded-xl border-2 transition-all text-left',
                          theme === 'light' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                        )}
                      >
                        <div className="w-full h-12 sm:h-20 rounded-lg bg-gradient-to-br from-white to-gray-100 border mb-2 sm:mb-3" />
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-sm sm:text-base">Light</span>
                          {theme === 'light' && <Check className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />}
                        </div>
                      </button>
                      <button
                        onClick={() => handleThemeChange('dark')}
                        className={cn(
                          'p-3 sm:p-4 rounded-xl border-2 transition-all text-left',
                          theme === 'dark' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                        )}
                      >
                        <div className="w-full h-12 sm:h-20 rounded-lg bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 mb-2 sm:mb-3" />
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-sm sm:text-base">Dark</span>
                          {theme === 'dark' && <Check className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />}
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Currency */}
                  <div className="bento-item">
                    <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4 sm:mb-6">
                      <DollarSign className="w-5 h-5 inline mr-2" />
                      Currency
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                      {currencies.map((currency) => (
                        <button
                          key={currency.code}
                          onClick={() => {
                            setFormData({ ...formData, currency: currency.code });
                            updateProfile({ currency: currency.code });
                          }}
                          className={cn(
                            'p-2 sm:p-3 rounded-xl border transition-all text-left',
                            formData.currency === currency.code
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover:border-primary/50'
                          )}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-lg sm:text-xl font-bold text-primary">{currency.symbol}</span>
                            <div className="min-w-0">
                              <p className="font-medium text-xs sm:text-sm">{currency.code}</p>
                              <p className="text-xs text-muted-foreground truncate">{currency.name}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </TabsContent>

              {/* Security Tab */}
              <TabsContent value="security">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="bento-item">
                    <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4 sm:mb-6">
                      <Lock className="w-5 h-5 inline mr-2" />
                      Change Password
                    </h3>
                    
                    <div className="space-y-4 max-w-md">
                      <div className="space-y-2">
                        <Label htmlFor="newPassword" className="text-sm">New Password</Label>
                        <Input
                          id="newPassword"
                          type="password"
                          value={passwordData.newPassword}
                          onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                          placeholder="Enter new password"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword" className="text-sm">Confirm New Password</Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={passwordData.confirmPassword}
                          onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                          placeholder="Confirm new password"
                        />
                      </div>

                      <Button onClick={handleChangePassword} disabled={saving} className="w-full sm:w-auto">
                        {saving ? 'Updating...' : 'Update Password'}
                      </Button>
                    </div>
                  </div>

                  {/* Logout */}
                  <div className="bento-item border-destructive/20">
                    <h3 className="font-semibold text-base sm:text-lg text-foreground mb-4">
                      <LogOut className="w-5 h-5 inline mr-2" />
                      Sign Out
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Sign out of your account. You will need to log in again to access your data.
                    </p>
                    <Button variant="destructive" onClick={handleLogout} className="gap-2 w-full sm:w-auto">
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </Button>
                  </div>
                </motion.div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </PrivacyProvider>
  );
};

export default Settings;
