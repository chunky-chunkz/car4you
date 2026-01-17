'use client';

import React from 'react';

const BudgetSection = ({ register, errors, watch, setValue }) => {
  const budgetRange = watch('budgetRange') || 50;
  const priorities = [
    {
      value: 'price',
      label: 'Preis',
      description: 'Günstigster Preis ist am wichtigsten'
    },
    {
      value: 'comfort',
      label: 'Komfort',
      description: 'Beste Ausstattung und Bequemlichkeit'
    },
    {
      value: 'sustainability',
      label: 'Nachhaltigkeit',
      description: 'Umweltfreundliche Optionen bevorzugen'
    },
    {
      value: 'design',
      label: 'Design',
      description: 'Modernes Aussehen und Style'
    }
  ];

  const handleSliderChange = (e) => {
    setValue('budgetRange', parseInt(e.target.value));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-black">Budget & Zufriedenheit</h2>

      {/* Preisrahmen Slider */}
      <div>
        <label className="block text-sm font-medium text-black mb-4">
          Preisrahmen (CHF/Tag) *
        </label>

        <div className="space-y-4">
          <div className="px-2">
            <input
              type="range"
              min="40"
              max="120"
              step="1"
              {...register('budgetRange', { 
                required: 'Preisrahmen ist erforderlich',
                min: 40,
                max: 120
              })}
              onChange={handleSliderChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-thumb-blue"
            />
          </div>

          <div className="flex justify-between text-xs text-gray-500">
            <span>40 CHF</span>
            <span>80 CHF</span>
            <span>120 CHF</span>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg">
              <span className="text-2xl font-bold text-blue-900">
                {budgetRange} CHF/Tag
              </span>
            </div>
          </div>
        </div>

        {errors.budgetRange && (
          <p className="mt-2 text-sm text-red-600">{errors.budgetRange.message}</p>
        )}
      </div>

      {/* Priorität */}
      <div>
        <label className="block text-sm font-medium text-black mb-3">
          Wichtigste Priorität *
        </label>
        <div className="space-y-3">
          {priorities.map((priority) => (
            <div key={priority.value} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center h-5">
                <input
                  type="radio"
                  id={priority.value}
                  value={priority.value}
                  {...register('priority', { required: 'Priorität ist erforderlich' })}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
              </div>
              <div className="flex-1 min-w-0">
                <label htmlFor={priority.value} className="text-sm font-medium text-black cursor-pointer">
                  {priority.label}
                </label>
                <p className="text-sm text-gray-500 mt-1">
                  {priority.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        {errors.priority && (
          <p className="mt-2 text-sm text-red-600">{errors.priority.message}</p>
        )}
      </div>
    </div>
  );
};

export default BudgetSection;
