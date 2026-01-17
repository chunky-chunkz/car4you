import React from 'react';

const PersonalDetailsSection = ({ register, errors }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-black">Persönliche Angaben</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Vorname */}
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-black mb-2">
            Vorname *
          </label>
          <input
            type="text"
            id="firstName"
            {...register('firstName', { required: 'Vorname ist erforderlich' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Max"
          />
          {errors.firstName && (
            <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
          )}
        </div>

        {/* Nachname */}
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-black mb-2">
            Nachname *
          </label>
          <input
            type="text"
            id="lastName"
            {...register('lastName', { required: 'Nachname ist erforderlich' })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Mustermann"
          />
          {errors.lastName && (
            <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      {/* E-Mail */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
          E-Mail *
        </label>
        <input
          type="email"
          id="email"
          {...register('email', {
            required: 'E-Mail ist erforderlich',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Ungültige E-Mail-Adresse'
            }
          })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="max.mustermann@example.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      {/* Telefon */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-black mb-2">
          Telefon *
        </label>
        <div className="flex gap-2">
          <div className="w-24">
            <input
              type="text"
              id="areaCode"
              {...register('areaCode', {
                required: 'Vorwahl ist erforderlich',
                pattern: {
                  value: /^\+\d{1,4}$/,
                  message: 'Ungültige Vorwahl (z.B. +41)'
                },
                maxLength: {
                  value: 6,
                  message: 'Maximal 6 Zeichen'
                }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="+41"
              maxLength="6"
            />
          </div>
          <div className="flex-1">
            <input
              type="tel"
              id="phone"
              {...register('phone', {
                required: 'Telefonnummer ist erforderlich',
                pattern: {
                  value: /^\d+$/,
                  message: 'Nur Ziffern erlaubt'
                },
                maxLength: {
                  value: 9,
                  message: 'Maximal 9 Ziffern'
                }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="123 456789"
              maxLength="9"
            />
          </div>
        </div>
        {(errors.areaCode || errors.phone) && (
          <div className="mt-1 text-sm text-red-600">
            {errors.areaCode?.message || errors.phone?.message}
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalDetailsSection;
