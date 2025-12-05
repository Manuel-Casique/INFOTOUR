// src/app/consultas/test-api.js
// Archivo temporal para probar la conexión
"use client";

import { useEffect, useState } from 'react';
import { getChequeos } from '@/lib/api';

export default function TestAPI() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('🔍 Testing API connection...');
    console.log('API URL:', process.env.NEXT_PUBLIC_API);
    
    getChequeos({ page: 1 })
      .then(data => {
        console.log('✅ API Response:', data);
        setResult(JSON.stringify(data, null, 2));
      })
      .catch(err => {
        console.error('❌ API Error:', err);
        setError(err.message);
      });
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">API Connection Test</h1>
      <div className="bg-gray-100 p-4 rounded">
        <p><strong>API URL:</strong> {process.env.NEXT_PUBLIC_API || 'NOT SET'}</p>
        {error && (
          <div className="mt-4 p-4 bg-red-100 text-red-800 rounded">
            <strong>Error:</strong> {error}
          </div>
        )}
        {result && (
          <pre className="mt-4 p-4 bg-white rounded overflow-auto text-xs">
            {result}
          </pre>
        )}
      </div>
    </div>
  );
}
