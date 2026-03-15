import React, { useState } from 'react';
import { Send, Users, BellRing } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useStore } from '../../context/StoreContext';

export function AdminNotifications() {
  const { notifications, addNotification } = useStore();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [target, setTarget] = useState('all');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    
    addNotification({
      title,
      message,
      target
    });

    alert('Notification sent successfully!');
    setTitle('');
    setMessage('');
  };

  const getTargetLabel = (target: string) => {
    switch(target) {
      case 'all': return 'All Users';
      case 'active': return 'Active Customers';
      case 'inactive': return 'Inactive Users';
      default: return target;
    }
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Notification System</h1>
        <p className="text-gray-500 dark:text-gray-400">Send announcements, offers, and updates to your users.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Compose Form */}
        <div className="md:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-border shadow-sm p-6">
          <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
            <BellRing className="h-5 w-5 text-brand-orange" /> Compose Notification
          </h2>
          
          <form onSubmit={handleSend} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium">Target Audience</label>
              <select 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
              >
                <option value="all">All Users</option>
                <option value="active">Active Customers</option>
                <option value="inactive">Inactive Users</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Notification Title</label>
              <Input 
                required 
                placeholder="e.g., Eid Special Discount! 🌙" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Message Body</label>
              <textarea 
                required
                rows={5}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="pt-4 flex justify-end">
              <Button type="submit" className="gap-2">
                <Send className="h-4 w-4" /> Send Notification
              </Button>
            </div>
          </form>
        </div>

        {/* Recent Notifications */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-border shadow-sm p-6">
          <h2 className="text-lg font-bold mb-6">Recent Broadcasts</h2>
          
          <div className="space-y-6">
            {notifications.length > 0 ? (
              notifications.map((notif, index) => (
                <div key={notif.id} className={`relative pl-4 border-l-2 ${index === 0 ? 'border-brand-orange' : 'border-gray-200 dark:border-gray-700'}`}>
                  <div className={`absolute -left-1.5 top-1.5 h-3 w-3 rounded-full ${index === 0 ? 'bg-brand-orange' : 'bg-gray-200 dark:bg-gray-700'}`} />
                  <p className={`font-medium text-sm ${index !== 0 ? 'text-gray-600 dark:text-gray-300' : ''}`}>{notif.title}</p>
                  <p className="text-xs text-gray-500 mt-1">Sent to: {getTargetLabel(notif.target)} • {getTimeAgo(notif.date)}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">No recent broadcasts.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
