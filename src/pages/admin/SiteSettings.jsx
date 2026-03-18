import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Save, Loader2 } from 'lucide-react';

const SiteSettings = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  
  const [heroSettings, setHeroSettings] = useState({
    name: 'Trishan Saha',
    title: 'Full Stack Developer',
    location: 'Dhaka, Bangladesh',
    headline: 'Building Scalable Web Solutions with Modern Tech Stack',
    description: 'Results-driven Full Stack Developer with 2+ years of professional experience, specializing in WordPress, React, Next.js, and modern JavaScript applications.',
    phone: '+8801629803900',
    email: 'trishansaha43@gmail.com',
    github_url: 'https://github.com',
    linkedin_url: 'https://linkedin.com',
  });

  const [seoSettings, setSeoSettings] = useState({
    site_title: 'Trishan Saha - Full Stack Developer',
    site_description: 'Portfolio website of Trishan Saha, a Full Stack Developer specializing in React, Next.js, and WordPress development.',
    og_image: '',
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setIsLoading(true);
    
    const { data, error } = await supabase
      .from('site_settings')
      .select('*');

    if (!error && data) {
      data.forEach((setting) => {
        if (setting.key === 'hero') {
          setHeroSettings({ ...heroSettings, ...setting.value });
        }
        if (setting.key === 'seo') {
          setSeoSettings({ ...seoSettings, ...setting.value });
        }
      });
    }
    
    setIsLoading(false);
  };

  const saveSettings = async (key, value) => {
    setIsSaving(true);

    const { data: existing } = await supabase
      .from('site_settings')
      .select('id')
      .eq('key', key)
      .maybeSingle();

    let error;
    if (existing) {
      const result = await supabase
        .from('site_settings')
        .update({ value })
        .eq('key', key);
      error = result.error;
    } else {
      const result = await supabase
        .from('site_settings')
        .insert([{ key, value }]);
      error = result.error;
    }

    if (error) {
      toast({
        title: 'Error saving settings',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'Settings saved successfully' });
    }

    setIsSaving(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-muted-foreground">Loading settings...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Site Settings</h2>
        <p className="text-muted-foreground">Manage your website's general settings.</p>
      </div>

      {/* Hero Section Settings */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Hero Section</h3>
          <Button 
            onClick={() => saveSettings('hero', heroSettings)}
            disabled={isSaving}
            className="gap-2"
          >
            {isSaving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save Hero
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={heroSettings.name}
              onChange={(e) => setHeroSettings({ ...heroSettings, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="title">Title/Role</Label>
            <Input
              id="title"
              value={heroSettings.title}
              onChange={(e) => setHeroSettings({ ...heroSettings, title: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={heroSettings.location}
            onChange={(e) => setHeroSettings({ ...heroSettings, location: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="headline">Headline</Label>
          <Input
            id="headline"
            value={heroSettings.headline}
            onChange={(e) => setHeroSettings({ ...heroSettings, headline: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={heroSettings.description}
            onChange={(e) => setHeroSettings({ ...heroSettings, description: e.target.value })}
            rows={3}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={heroSettings.phone}
              onChange={(e) => setHeroSettings({ ...heroSettings, phone: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={heroSettings.email}
              onChange={(e) => setHeroSettings({ ...heroSettings, email: e.target.value })}
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="github_url">GitHub URL</Label>
            <Input
              id="github_url"
              value={heroSettings.github_url}
              onChange={(e) => setHeroSettings({ ...heroSettings, github_url: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedin_url">LinkedIn URL</Label>
            <Input
              id="linkedin_url"
              value={heroSettings.linkedin_url}
              onChange={(e) => setHeroSettings({ ...heroSettings, linkedin_url: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* SEO Settings */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">SEO Settings</h3>
          <Button 
            onClick={() => saveSettings('seo', seoSettings)}
            disabled={isSaving}
            className="gap-2"
          >
            {isSaving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save SEO
          </Button>
        </div>

        <div className="space-y-2">
          <Label htmlFor="site_title">Site Title</Label>
          <Input
            id="site_title"
            value={seoSettings.site_title}
            onChange={(e) => setSeoSettings({ ...seoSettings, site_title: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="site_description">Site Description</Label>
          <Textarea
            id="site_description"
            value={seoSettings.site_description}
            onChange={(e) => setSeoSettings({ ...seoSettings, site_description: e.target.value })}
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="og_image">OG Image URL</Label>
          <Input
            id="og_image"
            value={seoSettings.og_image}
            onChange={(e) => setSeoSettings({ ...seoSettings, og_image: e.target.value })}
            placeholder="https://..."
          />
        </div>
      </div>
    </div>
  );
};

export default SiteSettings;
