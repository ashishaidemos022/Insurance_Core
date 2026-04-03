import React, { useState } from 'react';
import { X, AlertTriangle, Calendar, MapPin, DollarSign, FileText, User, Phone, Mail } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useCustomers, useAppUsers } from '../../hooks/useSupabaseData';

interface ClaimFilingModalProps {
  isOpen: boolean;
  onClose: () => void;
  customerId?: string;
  onClaimFiled?: () => void;
}

const claimTypes = [
  'Auto Collision',
  'Auto Comprehensive',
  'Property Damage',
  'Liability',
  'Theft',
  'Fire',
  'Water Damage',
  'Wind/Hail',
  'Personal Injury',
  'Other'
];

const priorities = [
  { value: 'Low', label: 'Low', color: 'text-green-600' },
  { value: 'Medium', label: 'Medium', color: 'text-yellow-600' },
  { value: 'High', label: 'High', color: 'text-orange-600' },
  { value: 'Urgent', label: 'Urgent', color: 'text-red-600' }
];

export default function ClaimFilingModal({ isOpen, onClose, customerId, onClaimFiled }: ClaimFilingModalProps) {
  const [formData, setFormData] = useState({
    customer_id: customerId || '',
    policy_id: '',
    type: '',
    priority: 'Medium',
    incident_date: '',
    description: '',
    location: '',
    claim_amount: '',
    reserve_amount: '',
    adjuster_id: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  const { data: customers } = useCustomers();
  const { data: appUsers } = useAppUsers();

  // Get customer policies
  const [customerPolicies, setCustomerPolicies] = useState([]);
  const [loadingPolicies, setLoadingPolicies] = useState(false);

  React.useEffect(() => {
    if (formData.customer_id) {
      fetchCustomerPolicies(formData.customer_id);
    }
  }, [formData.customer_id]);

  const fetchCustomerPolicies = async (customerId: string) => {
    setLoadingPolicies(true);
    try {
      const { data, error } = await supabase
        .from('insurance_policies')
        .select('*')
        .eq('customer_id', customerId)
        .eq('status', 'Active');
      
      if (error) throw error;
      setCustomerPolicies(data || []);
    } catch (err) {
      console.error('Error fetching customer policies:', err);
    } finally {
      setLoadingPolicies(false);
    }
  };

  const generateClaimNumber = () => {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    return `CLM-${year}-${random}`;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const validateStep = (stepNumber: number) => {
    switch (stepNumber) {
      case 1:
        return formData.customer_id && formData.policy_id && formData.type;
      case 2:
        return formData.incident_date && formData.description && formData.location;
      case 3:
        return true; // Optional fields
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    } else {
      setError('Please fill in all required fields');
    }
  };

  const handleBack = () => {
    setStep(step - 1);
    setError('');
  };

  const handleSubmit = async () => {
    if (!validateStep(step)) {
      setError('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const claimNumber = generateClaimNumber();
      const now = new Date().toISOString();

      const claimData = {
        claim_number: claimNumber,
        customer_id: formData.customer_id,
        policy_id: formData.policy_id,
        type: formData.type,
        status: 'FNOL Received',
        priority: formData.priority,
        report_date: now,
        incident_date: formData.incident_date,
        claim_amount: formData.claim_amount ? parseFloat(formData.claim_amount) : 0,
        reserve_amount: formData.reserve_amount ? parseFloat(formData.reserve_amount) : 0,
        adjuster_id: formData.adjuster_id || null,
        description: formData.description,
        location: formData.location,
        last_activity: now,
        created_at: now,
        updated_at: now
      };

      const { error: insertError } = await supabase
        .from('insurance_claims')
        .insert([claimData]);

      if (insertError) throw insertError;

      // Reset form
      setFormData({
        customer_id: customerId || '',
        policy_id: '',
        type: '',
        priority: 'Medium',
        incident_date: '',
        description: '',
        location: '',
        claim_amount: '',
        reserve_amount: '',
        adjuster_id: ''
      });
      setStep(1);
      
      if (onClaimFiled) onClaimFiled();
      onClose();
      
      // Show success message (you could add a toast notification here)
      alert(`Claim ${claimNumber} has been successfully filed!`);
      
    } catch (err) {
      console.error('Error filing claim:', err);
      setError(err instanceof Error ? err.message : 'Failed to file claim');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedCustomer = customers.find(c => c.customer_id === formData.customer_id);
  const selectedPolicy = customerPolicies.find((p: any) => p.id === formData.policy_id);
  const adjusters = appUsers.filter(user => user.user_roles?.name === 'claims_adjuster');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose}></div>

        <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full sm:p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">File New Claim (FNOL)</h3>
                <p className="text-sm text-gray-500">Step {step} of 3</p>
              </div>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center">
              {[1, 2, 3].map((stepNumber) => (
                <React.Fragment key={stepNumber}>
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                    stepNumber <= step 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {stepNumber}
                  </div>
                  {stepNumber < 3 && (
                    <div className={`flex-1 h-1 mx-2 ${
                      stepNumber < step ? 'bg-blue-600' : 'bg-gray-200'
                    }`}></div>
                  )}
                </React.Fragment>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>Basic Info</span>
              <span>Incident Details</span>
              <span>Additional Info</span>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Step 1: Basic Information */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Customer *
                </label>
                <select
                  value={formData.customer_id}
                  onChange={(e) => handleInputChange('customer_id', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Customer</option>
                  {customers.map((customer: any) => (
                    <option key={customer.customer_id} value={customer.customer_id}>
                      {customer.first_name} {customer.last_name} - {customer.email}
                    </option>
                  ))}
                </select>
              </div>

              {formData.customer_id && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Policy *
                  </label>
                  <select
                    value={formData.policy_id}
                    onChange={(e) => handleInputChange('policy_id', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                    disabled={loadingPolicies}
                  >
                    <option value="">Select Policy</option>
                    {customerPolicies.map((policy: any) => (
                      <option key={policy.id} value={policy.id}>
                        {policy.policy_number} - {policy.type} (${policy.premium}/year)
                      </option>
                    ))}
                  </select>
                  {loadingPolicies && (
                    <p className="text-sm text-gray-500 mt-1">Loading policies...</p>
                  )}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Claim Type *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => handleInputChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Claim Type</option>
                  {claimTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Priority
                </label>
                <select
                  value={formData.priority}
                  onChange={(e) => handleInputChange('priority', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {priorities.map((priority) => (
                    <option key={priority.value} value={priority.value}>
                      {priority.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Incident Details */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Incident Date *
                </label>
                <input
                  type="datetime-local"
                  value={formData.incident_date}
                  onChange={(e) => handleInputChange('incident_date', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="Enter incident location"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe what happened..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>
          )}

          {/* Step 3: Additional Information */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estimated Claim Amount
                  </label>
                  <input
                    type="number"
                    value={formData.claim_amount}
                    onChange={(e) => handleInputChange('claim_amount', e.target.value)}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Reserve Amount
                  </label>
                  <input
                    type="number"
                    value={formData.reserve_amount}
                    onChange={(e) => handleInputChange('reserve_amount', e.target.value)}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Assign Adjuster
                </label>
                <select
                  value={formData.adjuster_id}
                  onChange={(e) => handleInputChange('adjuster_id', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Assign Later</option>
                  {adjusters.map((adjuster: any) => (
                    <option key={adjuster.id} value={adjuster.id}>
                      {adjuster.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Summary */}
              <div className="bg-gray-50 rounded-lg p-4 mt-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Claim Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customer:</span>
                    <span className="font-medium">
                      {selectedCustomer ? `${selectedCustomer.first_name} ${selectedCustomer.last_name}` : 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Policy:</span>
                    <span className="font-medium">
                      {selectedPolicy ? `${selectedPolicy.policy_number} - ${selectedPolicy.type}` : 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Claim Type:</span>
                    <span className="font-medium">{formData.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Priority:</span>
                    <span className={`font-medium ${priorities.find(p => p.value === formData.priority)?.color}`}>
                      {formData.priority}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Incident Date:</span>
                    <span className="font-medium">
                      {formData.incident_date ? new Date(formData.incident_date).toLocaleString() : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
            <div className="flex space-x-3">
              {step > 1 && (
                <button
                  onClick={handleBack}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Back
                </button>
              )}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              
              {step < 3 ? (
                <button
                  onClick={handleNext}
                  disabled={!validateStep(step)}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="px-4 py-2 text-sm font-medium text-white bg-orange-600 border border-transparent rounded-md hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Filing Claim...
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      File Claim
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}