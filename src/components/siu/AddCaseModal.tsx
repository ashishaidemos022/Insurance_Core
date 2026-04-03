import React, { useState } from 'react';
import { X, Shield, AlertTriangle, Calendar, MapPin, DollarSign, FileText, User } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useCustomers, usePolicies, useClaims, useAppUsers } from '../../hooks/useSupabaseData';

interface AddCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCaseAdded?: () => void;
}

const riskScores = [
  { value: 'High', label: 'High Risk', color: 'text-red-600' },
  { value: 'Medium', label: 'Medium Risk', color: 'text-yellow-600' },
  { value: 'Low', label: 'Low Risk', color: 'text-green-600' }
];

const statuses = [
  { value: 'New', label: 'New' },
  { value: 'Under Review', label: 'Under Review' },
  { value: 'Escalated', label: 'Escalated' },
  { value: 'Closed', label: 'Closed' }
];

const priorities = [
  { value: 'Urgent', label: 'Urgent', color: 'text-red-600' },
  { value: 'High', label: 'High', color: 'text-orange-600' },
  { value: 'Medium', label: 'Medium', color: 'text-yellow-600' },
  { value: 'Low', label: 'Low', color: 'text-green-600' }
];

const commonRiskFactors = [
  'Multiple claims in short timeframe',
  'Unusual accident location',
  'High claim amount vs policy premium',
  'Inconsistent witness statements',
  'Previous fraud history',
  'Suspicious documentation timing',
  'Unusual injury patterns',
  'Delayed reporting',
  'Conflicting medical reports',
  'Suspicious vendor relationships'
];

export default function AddCaseModal({ isOpen, onClose, onCaseAdded }: AddCaseModalProps) {
  const [formData, setFormData] = useState({
    claim_id: '',
    customer_id: '',
    policy_id: '',
    risk_score: 'Medium',
    status: 'New',
    investigator_id: '',
    priority: 'Medium',
    ai_insight: '',
    fraud_savings: '',
    investigation_notes: ''
  });
  const [selectedRiskFactors, setSelectedRiskFactors] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  const { data: customers } = useCustomers();
  const { data: policies } = usePolicies();
  const { data: claims } = useClaims();
  const { data: appUsers } = useAppUsers();

  // Get customer policies when customer is selected
  const [customerPolicies, setCustomerPolicies] = useState([]);
  const [customerClaims, setCustomerClaims] = useState([]);

  React.useEffect(() => {
    if (formData.customer_id) {
      const filteredPolicies = policies.filter(p => p.customer_id === formData.customer_id);
      const filteredClaims = claims.filter(c => c.customer_id === formData.customer_id);
      setCustomerPolicies(filteredPolicies);
      setCustomerClaims(filteredClaims);
    } else {
      setCustomerPolicies([]);
      setCustomerClaims([]);
    }
  }, [formData.customer_id, policies, claims]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleRiskFactorToggle = (factor: string) => {
    setSelectedRiskFactors(prev => 
      prev.includes(factor) 
        ? prev.filter(f => f !== factor)
        : [...prev, factor]
    );
  };

  const validateStep = (stepNumber: number) => {
    switch (stepNumber) {
      case 1:
        return formData.customer_id && formData.claim_id;
      case 2:
        return formData.risk_score && formData.status && formData.priority;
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
      const now = new Date().toISOString();
      
      const caseData = {
        claim_id: formData.claim_id,
        customer_id: formData.customer_id,
        policy_id: formData.policy_id || null,
        risk_score: formData.risk_score,
        status: formData.status,
        investigator_id: formData.investigator_id || null,
        flagged_date: now,
        days_open: 0,
        priority: formData.priority,
        ai_insight: formData.ai_insight || null,
        risk_factors: JSON.stringify(selectedRiskFactors),
        fraud_savings: formData.fraud_savings ? parseFloat(formData.fraud_savings) : 0,
        investigation_notes: formData.investigation_notes || null,
        network_connections: JSON.stringify({}),
        evidence_documents: JSON.stringify([]),
        tasks: JSON.stringify([]),
        timeline_events: JSON.stringify([
          {
            action: 'Case manually created',
            user: 'Administrator',
            timestamp: now,
            type: 'system'
          }
        ]),
        created_at: now,
        updated_at: now,
        last_activity: now
      };

      const { error: insertError } = await supabase
        .from('insurance_flagged_claims')
        .insert([caseData]);

      if (insertError) throw insertError;

      // Reset form
      setFormData({
        claim_id: '',
        customer_id: '',
        policy_id: '',
        risk_score: 'Medium',
        status: 'New',
        investigator_id: '',
        priority: 'Medium',
        ai_insight: '',
        fraud_savings: '',
        investigation_notes: ''
      });
      setSelectedRiskFactors([]);
      setStep(1);
      
      if (onCaseAdded) onCaseAdded();
      onClose();
      
      // Show success message
      alert('SIU case has been successfully created!');
      
    } catch (err) {
      console.error('Error creating SIU case:', err);
      setError(err instanceof Error ? err.message : 'Failed to create SIU case');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedCustomer = customers.find(c => c.customer_id === formData.customer_id);
  const selectedClaim = claims.find(c => c.id === formData.claim_id);
  const selectedPolicy = policies.find(p => p.id === formData.policy_id);
  const investigators = appUsers.filter(user => user.user_roles?.name === 'claims_adjuster' || user.user_roles?.name === 'super_admin');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose}></div>

        <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full sm:p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <Shield className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-900">Add SIU Investigation Case</h3>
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
                      ? 'bg-red-600 text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {stepNumber}
                  </div>
                  {stepNumber < 3 && (
                    <div className={`flex-1 h-1 mx-2 ${
                      stepNumber < step ? 'bg-red-600' : 'bg-gray-200'
                    }`}></div>
                  )}
                </React.Fragment>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>Select Claim</span>
              <span>Investigation Details</span>
              <span>Additional Info</span>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Step 1: Select Claim */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Customer *
                </label>
                <select
                  value={formData.customer_id}
                  onChange={(e) => handleInputChange('customer_id', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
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
                    Claim *
                  </label>
                  <select
                    value={formData.claim_id}
                    onChange={(e) => handleInputChange('claim_id', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Claim</option>
                    {customerClaims.map((claim: any) => (
                      <option key={claim.id} value={claim.id}>
                        {claim.claim_number} - {claim.type} (${claim.claim_amount?.toLocaleString() || 'TBD'})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {formData.customer_id && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Related Policy (Optional)
                  </label>
                  <select
                    value={formData.policy_id}
                    onChange={(e) => handleInputChange('policy_id', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="">Select Policy (Optional)</option>
                    {customerPolicies.map((policy: any) => (
                      <option key={policy.id} value={policy.id}>
                        {policy.policy_number} - {policy.type} (${policy.premium}/year)
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Investigation Details */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Risk Score *
                  </label>
                  <select
                    value={formData.risk_score}
                    onChange={(e) => handleInputChange('risk_score', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  >
                    {riskScores.map((risk) => (
                      <option key={risk.value} value={risk.value}>
                        {risk.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  >
                    {statuses.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Priority *
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => handleInputChange('priority', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  >
                    {priorities.map((priority) => (
                      <option key={priority.value} value={priority.value}>
                        {priority.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Assign Investigator
                </label>
                <select
                  value={formData.investigator_id}
                  onChange={(e) => handleInputChange('investigator_id', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">Assign Later</option>
                  {investigators.map((investigator: any) => (
                    <option key={investigator.id} value={investigator.id}>
                      {investigator.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Risk Factors
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto border border-gray-200 rounded-md p-3">
                  {commonRiskFactors.map((factor) => (
                    <label key={factor} className="flex items-center space-x-2 text-sm">
                      <input
                        type="checkbox"
                        checked={selectedRiskFactors.includes(factor)}
                        onChange={() => handleRiskFactorToggle(factor)}
                        className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                      />
                      <span className="text-gray-700">{factor}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Additional Information */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  AI Insight
                </label>
                <textarea
                  value={formData.ai_insight}
                  onChange={(e) => handleInputChange('ai_insight', e.target.value)}
                  placeholder="Enter AI-generated insights or observations..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estimated Fraud Savings
                </label>
                <input
                  type="number"
                  value={formData.fraud_savings}
                  onChange={(e) => handleInputChange('fraud_savings', e.target.value)}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Investigation Notes
                </label>
                <textarea
                  value={formData.investigation_notes}
                  onChange={(e) => handleInputChange('investigation_notes', e.target.value)}
                  placeholder="Enter initial investigation notes..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              {/* Summary */}
              <div className="bg-gray-50 rounded-lg p-4 mt-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Case Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Customer:</span>
                    <span className="font-medium">
                      {selectedCustomer ? `${selectedCustomer.first_name} ${selectedCustomer.last_name}` : 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Claim:</span>
                    <span className="font-medium">
                      {selectedClaim ? `${selectedClaim.claim_number} - ${selectedClaim.type}` : 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Risk Score:</span>
                    <span className={`font-medium ${riskScores.find(r => r.value === formData.risk_score)?.color}`}>
                      {formData.risk_score}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Priority:</span>
                    <span className={`font-medium ${priorities.find(p => p.value === formData.priority)?.color}`}>
                      {formData.priority}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Risk Factors:</span>
                    <span className="font-medium">{selectedRiskFactors.length} selected</span>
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
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating Case...
                    </>
                  ) : (
                    <>
                      <Shield className="h-4 w-4 mr-2" />
                      Create SIU Case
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