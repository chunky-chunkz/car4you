import React from 'react';

const VehicleSelectionSection = ({ register, errors }) => {
  const categories = [
    { value: 'city', label: 'City (CHF 45/Tag)' },
    { value: 'family', label: 'Family (CHF 70/Tag)' },
    { value: 'suv', label: 'SUV (CHF 90/Tag)' },
    { value: 'sport', label: 'Sport (CHF 120/Tag)' },
    { value: 'e-car', label: 'E-Car (CHF 100/Tag)' }
  ];

  const transmissions = [
    { value: 'manual', label: 'Schaltgetriebe' },
    { value: 'automatic', label: 'Automatikgetriebe' }
  ];

  const colors = [
    { value: 'black', label: 'Schwarz' },
    { value: 'white', label: 'Weiss' },
    { value: 'silver', label: 'Silber' },
    { value: 'gray', label: 'Grau' },
    { value: 'blue', label: 'Blau' },
    { value: 'red', label: 'Rot' },
    { value: 'green', label: 'Grün' },
    { value: 'yellow', label: 'Gelb' }
  ];

  const handleCategoryChange = (e) => {
    const select = e.target;
    if (select.value) {
      select.classList.add('has-value');
    } else {
      select.classList.remove('has-value');
    }
  };

  const handleColorChange = (e) => {
    const select = e.target;
    if (select.value) {
      select.classList.add('has-value');
    } else {
      select.classList.remove('has-value');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-black">Fahrzeugwahl</h2>

      {/* Fahrzeugkategorie */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-black mb-2">
          Fahrzeugkategorie *
        </label>
        <select
          id="category"
          {...register('category', { required: 'Fahrzeugkategorie ist erforderlich' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          defaultValue=""
          onChange={handleCategoryChange}
        >
          <option value="" disabled>Bitte wählen...</option>
          {categories.map((category) => (
            <option key={category.value} value={category.value} className="text-black">
              {category.label}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
        )}
      </div>

      {/* Getriebe */}
      <div>
        <label className="block text-sm font-medium text-black mb-3">
          Getriebe *
        </label>
        <div className="space-y-2">
          {transmissions.map((transmission) => (
            <div key={transmission.value} className="flex items-center">
              <input
                type="radio"
                id={transmission.value}
                value={transmission.value}
                {...register('transmission', { required: 'Getriebe ist erforderlich' })}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <label htmlFor={transmission.value} className="ml-2 block text-sm text-black">
                {transmission.label}
              </label>
            </div>
          ))}
        </div>
        {errors.transmission && (
          <p className="mt-1 text-sm text-red-600">{errors.transmission.message}</p>
        )}
      </div>

      {/* Farbe */}
      <div>
        <label htmlFor="color" className="block text-sm font-medium text-black mb-2">
          Wunschfarbe (optional)
        </label>
        <select
          id="color"
          {...register('color')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          defaultValue=""
          onChange={handleColorChange}
        >
          <option value="" disabled>Farbe wählen...</option>
          {colors.map((color) => (
            <option key={color.value} value={color.value} className="text-black">
              {color.label}
            </option>
          ))}
        </select>
        <p className="mt-1 text-sm text-gray-500">
          Hinterlassen Sie uns Ihre Wunschfarbe. Verfügbarkeit nicht garantiert.
        </p>
      </div>
    </div>
  );
};

export default VehicleSelectionSection;
