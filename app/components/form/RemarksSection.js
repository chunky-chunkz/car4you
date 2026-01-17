'use client';

import React from 'react';

const RemarksSection = ({ register, errors, watch }) => {
  const remarks = watch('remarks') || '';
  const maxLength = 250;
  const remainingChars = maxLength - remarks.length;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-black">Bemerkungen</h2>

      <div>
        <label htmlFor="remarks" className="block text-sm font-medium text-black mb-2">
          Zusätzliche Bemerkungen (optional)
        </label>
        <textarea
          id="remarks"
          rows={4}
          {...register('remarks', {
            maxLength: {
              value: maxLength,
              message: `Maximal ${maxLength} Zeichen erlaubt`
            }
          })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-vertical"
          placeholder="Teilen Sie uns Ihre besonderen Wünsche oder Anmerkungen mit..."
        />
        {errors.remarks && (
          <p className="mt-1 text-sm text-red-600">{errors.remarks.message}</p>
        )}

        {/* Character Counter */}
        <div className="flex justify-between items-center mt-2">
          <p className="text-sm text-gray-500">
            Hier können Sie uns Ihre speziellen Wünsche mitteilen.
          </p>
          <div className={`text-sm font-medium ${remainingChars < 0 ? 'text-red-600' : remainingChars < 20 ? 'text-orange-600' : 'text-gray-500'}`}>
            {remainingChars < 0 ? `${Math.abs(remainingChars)} Zeichen zu viel` : `${remainingChars} Zeichen übrig`}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RemarksSection;
