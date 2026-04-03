import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useCustomers } from '../../hooks/useSupabaseData';
import CustomerInfoModal from '../customer/CustomerInfoModal';
import Header from './Header';
import Sidebar from './Sidebar';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const { data: customers } = useCustomers();

  useEffect(() => {
    console.log('Setting up realtime listener...');
    
    const channel = supabase
      .channel('ui_triggers')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'ui_triggers' 
      }, (payload) => {
        console.log('Received realtime payload:', payload);
        
        if (payload.new && payload.new.action_type === 'SHOW_CUSTOMER_INFO') {
          console.log('SHOW_CUSTOMER_INFO triggered for customer:', payload.new.customer_id);
          
          const customer = customers.find(c => c.customer_id === payload.new.customer_id);
          if (customer) {
            console.log('Found customer:', customer);
            setSelectedCustomer(customer);
            setNotificationMessage(`New Customer Info triggered externally (ID: ${payload.new.customer_id})`);
            setShowNotification(true);
            
            // Auto-hide notification after 5 seconds
            setTimeout(() => {
              setShowNotification(false);
            }, 5000);
          } else {
            console.log('Customer not found for ID:', payload.new.customer_id);
          }
        }
      })
      .subscribe((status) => {
        console.log('Subscription status:', status);
      });

    return () => {
      console.log('Cleaning up realtime listener...');
      supabase.removeChannel(channel);
    };
  }, [customers]);

  return (
    <>
      {/* Flash Notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg animate-pulse">
          <div className="flex items-center space-x-2">
            <div className="h-2 w-2 bg-white rounded-full animate-ping"></div>
            <span className="text-sm font-medium">{notificationMessage}</span>
          </div>
        </div>
      )}

      <div className="h-screen flex overflow-hidden bg-gray-100">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <div className="flex flex-col w-0 flex-1 overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          
          <main className="flex-1 relative overflow-y-auto focus:outline-none">
            <div className="py-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Customer Info Modal */}
      <CustomerInfoModal
        customer={selectedCustomer}
        isOpen={!!selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
      />
    </>
  );
}