import React, { useState, useEffect } from 'react';
import { Phone, Mail, MessageSquare, Calendar, User, Clock, Plus } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const getIconForType = (type: string) => {
  switch (type?.toLowerCase()) {
    case 'phone call': return Phone;
    case 'email': return Mail;
    case 'online chat': return MessageSquare;
    default: return User;
  }
};

const getTypeColor = (type: string) => {
  switch (type.toLowerCase()) {
    case 'phone call':
      return 'bg-green-100 text-green-800';
    case 'email':
      return 'bg-blue-100 text-blue-800';
    case 'online chat':
      return 'bg-purple-100 text-purple-800';
    case 'in-person meeting':
      return 'bg-orange-100 text-orange-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'border-l-red-500';
    case 'normal':
      return 'border-l-blue-500';
    case 'low':
      return 'border-l-green-500';
    default:
      return 'border-l-gray-500';
  }
};

export default function CustomerInteractions({ customerId }: { customerId: string }) {
  const [newInteractionOpen, setNewInteractionOpen] = useState(false);
  const [interactions, setInteractions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!customerId) return;
    async function fetchInteractions() {
      setLoading(true);
      const { data, error } = await supabase
        .from('insurance_interactions')
        .select(`*, insurance_app_users!interactions_agent_id_fkey(name)`)
        .eq('customer_id', customerId)
        .order('interaction_date', { ascending: false });
      if (!error) setInteractions(data || []);
      setLoading(false);
    }
    fetchInteractions();
  }, [customerId]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">Customer Interactions</h3>
        <button 
          onClick={() => setNewInteractionOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Log Interaction
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading interactions...</div>
      ) : (
      <div className="space-y-4">
        {interactions.map((interaction) => {
          const Icon = getIconForType(interaction.type);
          return (
          <div key={interaction.id} className={`bg-white border border-gray-200 rounded-lg p-6 border-l-4 ${getPriorityColor(interaction.priority)}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Icon className="h-5 w-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-medium text-gray-900">{interaction.subject}</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(interaction.type)}`}>
                      {interaction.type}
                    </span>
                  </div>

                  <p className="text-sm text-gray-700 mb-3">{interaction.summary}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                      {interaction.interaction_date ? new Date(interaction.interaction_date).toLocaleDateString() : '—'}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-gray-400" />
                      {interaction.interaction_date ? new Date(interaction.interaction_date).toLocaleTimeString() : '—'}
                      {interaction.duration && ` (${interaction.duration})`}
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2 text-gray-400" />
                      {interaction.insurance_app_users?.name || '—'}
                    </div>
                    <div className="flex items-center">
                      <span className="text-gray-600">Outcome: </span>
                      <span className="font-medium ml-1">{interaction.outcome}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
      )}

      {!loading && interactions.length === 0 && (
        <div className="text-center py-12 bg-white border border-gray-200 rounded-lg">
          <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Interactions Found</h3>
          <p className="text-gray-500">No customer interactions have been logged yet.</p>
        </div>
      )}

      {/* New Interaction Modal Placeholder */}
      {newInteractionOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setNewInteractionOpen(false)}></div>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div className="text-center">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Log New Interaction</h3>
                <p className="text-gray-500 mb-4">Interaction logging form would be implemented here.</p>
                <button 
                  onClick={() => setNewInteractionOpen(false)}
                  className="bg-gray-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-700"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}