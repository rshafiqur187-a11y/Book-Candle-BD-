import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Package, Heart, Settings, LogOut, Edit3 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export function Dashboard() {
  const { user, signOut, isLoading } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);

  if (isLoading) {
    return <div className="container mx-auto px-4 py-24 text-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const tabs = [
    { id: "profile", label: "My Profile", icon: User },
    { id: "orders", label: "Order History", icon: Package },
    { id: "favorites", label: "Saved Books", icon: Heart },
    { id: "settings", label: "Account Settings", icon: Settings },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-card rounded-2xl shadow-sm border border-border p-6 mb-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange text-2xl font-bold uppercase">
                {user.name.charAt(0)}
              </div>
              <div>
                <h2 className="font-bold text-lg leading-tight">{user.name}</h2>
                <p className="text-sm text-gray-500 truncate">{user.email}</p>
              </div>
            </div>
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${
                    activeTab === tab.id
                      ? "bg-brand-orange text-white shadow-sm"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          <Button
            variant="outline"
            className="w-full gap-2 text-red-500 border-red-200 hover:bg-red-50 dark:border-red-900/30 dark:hover:bg-red-900/20"
            onClick={handleSignOut}
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-card rounded-2xl shadow-sm border border-border p-8"
          >
            {activeTab === "profile" && (
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-border">
                  <h2 className="font-serif text-2xl font-bold">Personal Information</h2>
                  <Button variant="ghost" size="sm" onClick={() => setIsEditing(!isEditing)} className="gap-2">
                    <Edit3 className="h-4 w-4" /> {isEditing ? "Cancel" : "Edit"}
                  </Button>
                </div>
                
                <div className="space-y-6 max-w-md">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Full Name</label>
                    {isEditing ? (
                      <Input defaultValue={user.name} />
                    ) : (
                      <p className="font-medium text-lg">{user.name}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Email Address</label>
                    {isEditing ? (
                      <Input defaultValue={user.email} type="email" />
                    ) : (
                      <p className="font-medium text-lg">{user.email}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-500">Phone Number</label>
                    {isEditing ? (
                      <Input defaultValue="01917438909" type="tel" />
                    ) : (
                      <p className="font-medium text-lg">Not provided</p>
                    )}
                  </div>
                  
                  {isEditing && (
                    <Button className="mt-4" onClick={() => setIsEditing(false)}>
                      Save Changes
                    </Button>
                  )}
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div>
                <h2 className="font-serif text-2xl font-bold mb-8 pb-4 border-b border-border">Order History</h2>
                <div className="text-center py-12">
                  <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">No orders yet</h3>
                  <p className="text-gray-500 mb-6">When you place an order, it will appear here.</p>
                  <Button onClick={() => navigate("/store")}>Start Shopping</Button>
                </div>
              </div>
            )}

            {activeTab === "favorites" && (
              <div>
                <h2 className="font-serif text-2xl font-bold mb-8 pb-4 border-b border-border">Saved Books</h2>
                <div className="text-center py-12">
                  <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">No saved books</h3>
                  <p className="text-gray-500 mb-6">Save books you'd like to buy later.</p>
                  <Button onClick={() => navigate("/store")}>Browse Books</Button>
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div>
                <h2 className="font-serif text-2xl font-bold mb-8 pb-4 border-b border-border">Account Settings</h2>
                <div className="space-y-8 max-w-md">
                  <div>
                    <h3 className="font-bold text-lg mb-4">Change Password</h3>
                    <div className="space-y-4">
                      <Input type="password" placeholder="Current Password" />
                      <Input type="password" placeholder="New Password" />
                      <Input type="password" placeholder="Confirm New Password" />
                      <Button variant="secondary">Update Password</Button>
                    </div>
                  </div>
                  
                  <div className="pt-8 border-t border-border">
                    <h3 className="font-bold text-lg text-red-600 mb-2">Danger Zone</h3>
                    <p className="text-sm text-gray-500 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                    <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900/30 dark:hover:bg-red-900/20">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
