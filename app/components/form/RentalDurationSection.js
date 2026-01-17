'use client';

import React from 'react';

const RentalDurationSection = ({ register, errors, watch }) => {
  const pickupDateTime = watch('pickupDateTime');
  const returnDateTime = watch('returnDateTime');

  // Custom validation functions
  const validatePickupDateTime = (value) => {
    if (!value) return 'Abholdatum/-zeit ist erforderlich';

    const pickupDate = new Date(value);
    const now = new Date();

    if (pickupDate <= now) {
      return 'Abholung muss in der Zukunft liegen';
    }

    return true;
  };

  const validateReturnDateTime = (value) => {
    if (!value) return 'Rückgabedatum/-zeit ist erforderlich';

    if (!pickupDateTime) return true; // Skip validation if pickup not set yet

    const returnDate = new Date(value);
    const pickupDate = new Date(pickupDateTime);

    if (returnDate <= pickupDate) {
      return 'Rückgabe muss nach der Abholung liegen';
    }

    return true;
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-black">Mietdauer</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Abholung */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-black">Abholung</h3>

          <div>
            <label htmlFor="pickupDateTime" className="block text-sm font-medium text-black mb-2">
              Datum & Uhrzeit *
            </label>
            <input
              type="datetime-local"
              id="pickupDateTime"
              {...register('pickupDateTime', { validate: validatePickupDateTime })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              min={new Date().toISOString().slice(0, 16)}
            />
            {errors.pickupDateTime && (
              <p className="mt-1 text-sm text-red-600">{errors.pickupDateTime.message}</p>
            )}
          </div>
        </div>

        {/* Rückgabe */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-black">Rückgabe</h3>

          <div>
            <label htmlFor="returnDateTime" className="block text-sm font-medium text-black mb-2">
              Datum & Uhrzeit *
            </label>
            <input
              type="datetime-local"
              id="returnDateTime"
              {...register('returnDateTime', { validate: validateReturnDateTime })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              min={pickupDateTime || new Date().toISOString().slice(0, 16)}
            />
            {errors.returnDateTime && (
              <p className="mt-1 text-sm text-red-600">{errors.returnDateTime.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Duration Display */}
      {pickupDateTime && returnDateTime && (
        <div className={`p-4 rounded-md ${errors.returnDateTime ? 'bg-red-50 border border-red-200' : 'bg-blue-50'}`}>
          <h4 className="text-sm font-medium mb-2" style={{ color: errors.returnDateTime ? '#dc2626' : '#1e40af' }}>
            Mietdauer:
          </h4>
          <p className="text-sm" style={{ color: errors.returnDateTime ? '#dc2626' : '#1e3a8a' }}>
            {(() => {
              const pickup = new Date(pickupDateTime);
              const returnDate = new Date(returnDateTime);
              const diffMs = returnDate - pickup;
              const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
              const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

              if (diffMs < 0) {
                return 'Ungültige Dauer: Rückgabe liegt vor Abholung';
              } else if (diffDays > 0) {
                return `${diffDays} Tag${diffDays > 1 ? 'e' : ''} und ${diffHours} Stunde${diffHours > 1 ? 'n' : ''}`;
              } else {
                return `${diffHours} Stunde${diffHours > 1 ? 'n' : ''}`;
              }
            })()}
          </p>
        </div>
      )}
    </div>
  );
};

export default RentalDurationSection;
