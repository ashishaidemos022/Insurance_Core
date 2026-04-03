import React, { useState } from 'react';
import { FileText, Upload, Download, Eye, Trash2, Calendar, User, Filter } from 'lucide-react';
import { useDocuments } from '../../hooks/useSupabaseData';

const mockDocuments = [
  {
    id: 'DOC-001',
    name: 'Auto Policy Declaration Page',
    type: 'Policy Document',
    uploadDate: '2024-01-15',
    uploadedBy: 'Sarah Johnson',
    size: '2.3 MB',
    format: 'PDF',
    category: 'Policy',
  },
  {
    id: 'DOC-002',
    name: 'Vehicle Registration',
    type: 'Supporting Document',
    uploadDate: '2024-01-14',
    uploadedBy: 'John Smith',
    size: '1.1 MB',
    format: 'PDF',
    category: 'Vehicle',
  },
  {
    id: 'DOC-003',
    name: 'Accident Photos',
    type: 'Claim Evidence',
    uploadDate: '2024-01-10',
    uploadedBy: 'Mike Chen',
    size: '5.7 MB',
    format: 'ZIP',
    category: 'Claim',
  },
  {
    id: 'DOC-004',
    name: 'Police Report',
    type: 'Claim Evidence',
    uploadDate: '2024-01-09',
    uploadedBy: 'John Smith',
    size: '890 KB',
    format: 'PDF',
    category: 'Claim',
  },
  {
    id: 'DOC-005',
    name: 'Repair Estimate',
    type: 'Claim Evidence',
    uploadDate: '2024-01-11',
    uploadedBy: 'Auto Shop Inc',
    size: '1.5 MB',
    format: 'PDF',
    category: 'Claim',
  },
  {
    id: 'DOC-006',
    name: 'Payment Receipt',
    type: 'Billing Document',
    uploadDate: '2024-01-10',
    uploadedBy: 'System',
    size: '245 KB',
    format: 'PDF',
    category: 'Billing',
  },
];

const categoryColors = {
  Policy: 'bg-blue-100 text-blue-800',
  Vehicle: 'bg-green-100 text-green-800',
  Claim: 'bg-orange-100 text-orange-800',
  Billing: 'bg-purple-100 text-purple-800',
};

export default function CustomerDocuments({ customerId }: { customerId: string }) {
  const [filter, setFilter] = useState('all');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const { data: documents, loading, error } = useDocuments();

  // Use mock data since documents table doesn't exist yet
  const documentsToUse = error ? mockDocuments : documents;
  
  const filteredDocuments = filter === 'all' 
    ? documentsToUse 
    : documentsToUse.filter(doc => doc.category.toLowerCase() === filter.toLowerCase());

  const getFileIcon = (format: string) => {
    return FileText; // In a real app, you'd have different icons for different file types
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">Documents</h3>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-2 py-1"
            >
              <option value="all">All Documents</option>
              <option value="policy">Policy</option>
              <option value="vehicle">Vehicle</option>
              <option value="claim">Claim</option>
              <option value="billing">Billing</option>
            </select>
          </div>
          <button 
            onClick={() => setUploadModalOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 flex items-center"
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload Document
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
          <div className="grid grid-cols-12 gap-4 text-xs font-medium text-gray-500 uppercase tracking-wide">
            <div className="col-span-4">Document</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-2">Upload Date</div>
            <div className="col-span-2">Uploaded By</div>
            <div className="col-span-1">Size</div>
            <div className="col-span-1">Actions</div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredDocuments.map((document) => {
            const FileIcon = getFileIcon(document.format);
            return (
              <div key={document.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-4 flex items-center space-x-3">
                    <FileIcon className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{document.name}</p>
                      <p className="text-xs text-gray-500">{document.type}</p>
                    </div>
                  </div>
                  <div className="col-span-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      categoryColors[document.category as keyof typeof categoryColors]
                    }`}>
                      {document.category}
                    </span>
                  </div>
                  <div className="col-span-2 text-sm text-gray-600">
                    {new Date(document.uploadDate).toLocaleDateString()}
                  </div>
                  <div className="col-span-2 text-sm text-gray-600">
                    {document.uploadedBy}
                  </div>
                  <div className="col-span-1 text-sm text-gray-600">
                    {document.size}
                  </div>
                  <div className="col-span-1 flex items-center space-x-2">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="text-green-600 hover:text-green-800">
                      <Download className="h-4 w-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-800">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {filteredDocuments.length === 0 && (
        !loading && (
          <div className="text-center py-12 bg-white border border-gray-200 rounded-lg">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {error ? 'Documents Feature Not Available' : 'No Documents Found'}
            </h3>
            <p className="text-gray-500">
              {error ? 'The documents table is not yet implemented in the database.' : 'No documents match the current filter criteria.'}
            </p>
          </div>
        )
      )}

      {/* Upload Modal Placeholder */}
      {uploadModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setUploadModalOpen(false)}></div>
            <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6">
              <div className="text-center">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Document</h3>
                <p className="text-gray-500 mb-4">Document upload functionality would be implemented here.</p>
                <button 
                  onClick={() => setUploadModalOpen(false)}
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