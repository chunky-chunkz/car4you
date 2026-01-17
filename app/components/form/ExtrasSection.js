import React from 'react';

const ExtrasSection = ({ register }) => {
  const extras = [
    {
      id: 'childSeat',
      label: 'Kindersitz',
      description: 'Sicherer Kindersitz für Kinder bis 12 Jahre',
      price: '5 CHF/Tag'
    },
    {
      id: 'additionalDriver',
      label: 'Zusatzfahrer',
      description: 'Zweiter Fahrer ohne Aufpreis',
      price: 'kostenlos'
    },
    {
      id: 'navigation',
      label: 'Navigationssystem',
      description: 'GPS-Navigation mit aktuellen Karten',
      price: '8 CHF/Tag'
    },
    {
      id: 'roofBox',
      label: 'Dachbox',
      description: 'Zusätzlicher Stauraum für Gepäck',
      price: '12 CHF/Tag'
    },
    {
      id: 'fullInsurance',
      label: 'Vollkasko-Versicherung',
      description: 'Umfassender Schutz ohne Selbstbeteiligung',
      price: '15 CHF/Tag'
    }
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-black">Extras</h2>

      <div className="space-y-4">
        {extras.map((extra) => (
          <div key={extra.id} className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex items-center h-5">
              <input
                type="checkbox"
                id={extra.id}
                {...register(extra.id)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <label htmlFor={extra.id} className="text-sm font-medium text-black cursor-pointer">
                  {extra.label}
                </label>
                <span className="text-sm font-semibold text-blue-600">
                  {extra.price}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                {extra.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 p-4 rounded-md">
        <p className="text-sm text-blue-800">
          <strong>Hinweis:</strong> Die Preise für Extras werden zur Mietgebühr hinzugerechnet.
          Alle Extras sind optional und können vor Ort noch geändert werden.
        </p>
      </div>
    </div>
  );
};

export default ExtrasSection;
