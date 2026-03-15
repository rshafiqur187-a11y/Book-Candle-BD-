import React from 'react';
import { Save, Upload, Globe, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export function AdminSettings() {
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Website Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage your store's general information and contact details.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* General Info */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-border shadow-sm p-6">
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Globe className="h-5 w-5 text-brand-orange" /> General Information
          </h2>
          
          <div className="space-y-5">
            <div className="flex items-center gap-6">
              <div className="h-24 w-24 rounded-lg bg-gray-100 dark:bg-gray-700 border-2 border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
                <Upload className="h-6 w-6 mb-2" />
                <span className="text-xs font-medium">Upload Logo</span>
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">Store Name</label>
                <Input defaultValue="Book Candle BD" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Store Description</label>
              <textarea 
                rows={3}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
                defaultValue="A premium modern book selling website for Bangladesh with a beautiful UI, dark mode, and seamless shopping experience."
              />
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-border shadow-sm p-6">
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Phone className="h-5 w-5 text-brand-orange" /> Contact Details
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Phone className="h-4 w-4 text-gray-400" /> Phone Number / WhatsApp
              </label>
              <Input defaultValue="01917438909" />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-400" /> Email Address
              </label>
              <Input defaultValue="support@bookcandle.bd" />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-400" /> Physical Address
              </label>
              <Input defaultValue="Dhaka, Bangladesh" />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" className="gap-2">
            <Save className="h-4 w-4" /> Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
