'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

// Import all form sections
import PersonalDetailsSection from './form/PersonalDetailsSection';
import RentalDurationSection from './form/RentalDurationSection';
import VehicleSelectionSection from './form/VehicleSelectionSection';
import ExtrasSection from './form/ExtrasSection';
import BudgetSection from './form/BudgetSection';
import RemarksSection from './form/RemarksSection';

const CarRentalForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      budgetRange: 50
    }
  });

  const [showSummary, setShowSummary] = useState(false);
  const [formData, setFormData] = useState(null);

  const onReview = (data) => {
    setFormData(data);
    setShowSummary(true);
  };

  const onSubmit = () => {
    if (!formData) return;

    console.log('Formulardaten:', formData);

    // Formatierte Ausgabe für bessere Lesbarkeit
    console.log('=== CAR4YOU MIETANFRAGE ===');
    console.log('Persönliche Angaben:');
    console.log(`  Name: ${formData.firstName} ${formData.lastName}`);
    console.log(`  E-Mail: ${formData.email}`);
    console.log(`  Telefon: ${formData.areaCode} ${formData.phone}`);

    console.log('Mietdauer:');
    console.log(`  Abholung: ${new Date(formData.pickupDateTime).toLocaleString('de-DE')}`);
    console.log(`  Rückgabe: ${new Date(formData.returnDateTime).toLocaleString('de-DE')}`);

    console.log('Fahrzeugwahl:');
    console.log(`  Kategorie: ${formData.category}`);
    console.log(`  Getriebe: ${formData.transmission}`);
    if (formData.color) console.log(`  Wunschfarbe: ${formData.color}`);

    console.log('Extras:');
    const extras = [];
    if (formData.childSeat) extras.push('Kindersitz');
    if (formData.additionalDriver) extras.push('Zusatzfahrer');
    if (formData.navigation) extras.push('Navigation');
    if (formData.roofBox) extras.push('Dachbox');
    if (formData.fullInsurance) extras.push('Vollkasko');
    console.log(`  Ausgewählte Extras: ${extras.length > 0 ? extras.join(', ') : 'Keine'}`);

    console.log('Budget & Priorität:');
    const budgetLabels = {
      0: 'Budget (bis 50€/Tag)',
      25: 'Mittelklasse (bis 100€/Tag)',
      50: 'Komfort (bis 150€/Tag)',
      75: 'Premium (über 150€/Tag)',
      100: 'Premium (über 150€/Tag)'
    };
    console.log(`  Budget: ${budgetLabels[formData.budgetRange] || 'Nicht angegeben'}`);
    console.log(`  Priorität: ${formData.priority}`);

    if (formData.remarks) {
      console.log('Bemerkungen:');
      console.log(`  ${formData.remarks}`);
    }

    console.log('=== ENDE DER ANFRAGE ===');

    // Hier könnte später die API-Anfrage erfolgen
    alert('Vielen Dank für Ihre Anfrage! Die Daten wurden erfolgreich übermittelt.');
    setShowSummary(false);
    setFormData(null);
    reset();
  };

  if (showSummary && formData) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white shadow-xl rounded-lg border border-gray-200">
        <div className="mb-8 text-center">
          <div className="flex justify-center mb-4">
            <svg className="w-16 h-16 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012-2h2a2 2 0 012 2v2H8V5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14l-1 5H6l-1-5z" />
              <circle cx="7" cy="17" r="1" />
              <circle cx="17" cy="17" r="1" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Zusammenfassung Ihrer Anfrage</h1>
          <p className="text-lg text-gray-600">
            Bitte überprüfen Sie Ihre Angaben vor dem Absenden.
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-black mb-4">Persönliche Angaben</h2>
            <p className="text-black"><strong className="text-black">Name:</strong> {formData.firstName} {formData.lastName}</p>
            <p className="text-black"><strong className="text-black">E-Mail:</strong> {formData.email}</p>
            <p className="text-black"><strong className="text-black">Telefon:</strong> {formData.areaCode} {formData.phone}</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-black mb-4">Mietdauer</h2>
            <p className="text-black"><strong className="text-black">Abholung:</strong> {new Date(formData.pickupDateTime).toLocaleString('de-DE')}</p>
            <p className="text-black"><strong className="text-black">Rückgabe:</strong> {new Date(formData.returnDateTime).toLocaleString('de-DE')}</p>
            <p className="text-black"><strong className="text-black">Dauer:</strong> {(() => {
              const pickup = new Date(formData.pickupDateTime);
              const returnDate = new Date(formData.returnDateTime);
              const diffMs = returnDate - pickup;
              const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
              const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
              if (diffDays > 0) {
                return `${diffDays} Tag${diffDays > 1 ? 'e' : ''} und ${diffHours} Stunde${diffHours > 1 ? 'n' : ''}`;
              } else {
                return `${diffHours} Stunde${diffHours > 1 ? 'n' : ''}`;
              }
            })()}</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-black mb-4">Fahrzeugwahl</h2>
            <p className="text-black"><strong className="text-black">Kategorie:</strong> {(() => {
              const categoryLabels = {
                'city': 'City',
                'family': 'Familie',
                'suv': 'SUV',
                'sport': 'Sport',
                'e-car': 'Elektroauto'
              };
              return categoryLabels[formData.category] || formData.category;
            })()}</p>
            <p className="text-black"><strong className="text-black">Getriebe:</strong> {(() => {
              const transmissionLabels = {
                'manual': 'Schaltgetriebe',
                'automatic': 'Automatikgetriebe'
              };
              return transmissionLabels[formData.transmission] || formData.transmission;
            })()}</p>
            {formData.color && <p className="text-black"><strong className="text-black">Wunschfarbe:</strong> {(() => {
              const colorLabels = {
                'black': 'Schwarz',
                'white': 'Weiss',
                'silver': 'Silber',
                'gray': 'Grau',
                'blue': 'Blau',
                'red': 'Rot',
                'green': 'Grün',
                'yellow': 'Gelb'
              };
              return colorLabels[formData.color] || formData.color;
            })()}</p>}
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-black mb-4">Extras</h2>
            <p className="text-black"><strong className="text-black">Ausgewählte Extras:</strong> {(() => {
              const extras = [];
              if (formData.childSeat) extras.push('Kindersitz');
              if (formData.additionalDriver) extras.push('Zusatzfahrer');
              if (formData.navigation) extras.push('Navigation');
              if (formData.roofBox) extras.push('Dachbox');
              if (formData.fullInsurance) extras.push('Vollkasko');
              return extras.length > 0 ? extras.join(', ') : 'Keine';
            })()}</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-black mb-4">Budget & Priorität</h2>
            <p className="text-black"><strong className="text-black">Budget:</strong> {(() => {
              const value = formData.budgetRange;
              if (value <= 50) return 'Budget (bis 50€/Tag)';
              if (value <= 100) return 'Mittelklasse (bis 100€/Tag)';
              if (value <= 150) return 'Komfort (bis 150€/Tag)';
              return 'Premium (über 150€/Tag)';
            })()}</p>
            <p className="text-black"><strong className="text-black">Priorität:</strong> {(() => {
              const priorityLabels = {
                'price': 'Preis',
                'comfort': 'Komfort',
                'sustainability': 'Nachhaltigkeit',
                'design': 'Design'
              };
              return priorityLabels[formData.priority] || formData.priority;
            })()}</p>
          </div>

          {formData.remarks && (
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-2xl font-bold text-black mb-4">Bemerkungen</h2>
              <p className="text-black">{formData.remarks}</p>
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-gray-200 flex justify-between">
          <button
            type="button"
            onClick={() => setShowSummary(false)}
            className="bg-gray-600 text-white py-3 px-6 rounded-md font-medium hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Zurück zum Formular
          </button>
          <button
            type="button"
            onClick={onSubmit}
            className="bg-blue-600 text-white py-3 px-6 rounded-md font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Anfrage absenden
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-xl rounded-lg border border-gray-200">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Car4You</h1>
        <p className="text-lg text-gray-600">
          Ihr zuverlässiger Partner für Fahrzeugvermietung
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Füllen Sie das Formular aus, um Ihr Wunschfahrzeug zu reservieren.
        </p>
      </div>

      <form onSubmit={handleSubmit(onReview)} className="space-y-8">
        {/* Persönliche Angaben */}
        <PersonalDetailsSection register={register} errors={errors} />

        {/* Mietdauer */}
        <RentalDurationSection register={register} errors={errors} watch={watch} />

        {/* Fahrzeugwahl */}
        <VehicleSelectionSection register={register} errors={errors} />

        {/* Extras */}
        <ExtrasSection register={register} />

        {/* Budget & Zufriedenheit */}
        <BudgetSection register={register} errors={errors} watch={watch} setValue={setValue} />

        {/* Bemerkungen */}
        <RemarksSection register={register} errors={errors} watch={watch} />

        {/* Submit Button */}
        <div className="pt-6 border-t border-gray-200">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-md font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? 'Wird übermittelt...' : 'Weiter zur Zusammenfassung'}
          </button>

          <p className="text-sm text-gray-500 text-center mt-4">
            Mit dem Absenden erklären Sie sich mit unseren AGB einverstanden.
            Wir werden uns innerhalb von 24 Stunden bei Ihnen melden.
          </p>
        </div>
      </form>
    </div>
  );
};

export default CarRentalForm;
