
import React, { useState, useEffect, useCallback } from 'react';
import { User, LostItem, ItemStatus, ItemResponse } from './types';
import { mockDb } from './services/mockDb';
import Layout from './components/Layout';
import Auth from './components/Auth';
import Feed from './components/Feed';
import Dashboard from './components/Dashboard';
import AdminPanel from './components/AdminPanel';
import { UploadModal, ResponseModal } from './components/Modals';
import { PlusCircle } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(mockDb.getCurrentUser());
  const [items, setItems] = useState<LostItem[]>([]);
  const [activeTab, setActiveTab] = useState<'feed' | 'dashboard' | 'admin'>('feed');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [selectedItemForResponse, setSelectedItemForResponse] = useState<LostItem | null>(null);

  const fetchData = useCallback(() => {
    setItems(mockDb.getItems());
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleLogin = (newUser: User) => {
    mockDb.setCurrentUser(newUser);
    setUser(newUser);
  };

  const handleLogout = () => {
    mockDb.setCurrentUser(null);
    setUser(null);
  };

  const handlePostItem = (data: Omit<LostItem, 'id' | 'userId' | 'userName' | 'status' | 'createdAt'>) => {
    if (!user) return;
    const newItem: LostItem = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      userName: user.name,
      status: ItemStatus.LOST,
      createdAt: Date.now()
    };
    mockDb.addItem(newItem);
    fetchData();
    setIsUploadOpen(false);
  };

  const handleSendResponse = (message: string, proofImageUrl?: string) => {
    if (!user || !selectedItemForResponse) return;
    const response: ItemResponse = {
      id: Math.random().toString(36).substr(2, 9),
      itemId: selectedItemForResponse.id,
      responderId: user.id,
      responderName: user.name,
      message,
      proofImageUrl,
      timestamp: Date.now()
    };
    mockDb.addResponse(response);
    setSelectedItemForResponse(null);
    alert("Response sent to the owner! They'll be notified immediately.");
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="relative min-h-screen">
      <Layout 
        user={user} 
        onLogout={handleLogout} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
      >
        {activeTab === 'feed' && (
          <Feed items={items} onRespond={(item) => setSelectedItemForResponse(item)} />
        )}
        {activeTab === 'dashboard' && (
          <Dashboard user={user} items={items} refreshData={fetchData} />
        )}
        {activeTab === 'admin' && user.isAdmin && (
          <AdminPanel items={items} refreshData={fetchData} />
        )}

        {/* Persistent Floating Action Button */}
        <button 
          onClick={() => setIsUploadOpen(true)}
          className="fixed bottom-10 right-10 z-[60] bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-3 px-8 py-5 rounded-[2rem] shadow-3xl shadow-emerald-500/40 dark:shadow-none font-black transform hover:scale-110 active:scale-95 transition-all group"
        >
          <PlusCircle size={28} strokeWidth={3} className="group-hover:rotate-90 transition-transform" />
          <span className="hidden md:inline">Report Missing</span>
        </button>
      </Layout>

      <UploadModal 
        isOpen={isUploadOpen} 
        onClose={() => setIsUploadOpen(false)} 
        onSubmit={handlePostItem}
        currentUser={user}
      />

      <ResponseModal 
        isOpen={!!selectedItemForResponse} 
        onClose={() => setSelectedItemForResponse(null)}
        item={selectedItemForResponse}
        onSubmit={handleSendResponse}
        currentUser={user}
      />
    </div>
  );
};

export default App;
