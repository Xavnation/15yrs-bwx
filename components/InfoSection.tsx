import React from 'react';
import { PartyDetails } from '../types';
import { CalendarIcon, ClockIcon, LocationIcon } from './Icons';

interface InfoSectionProps {
  details: PartyDetails;
}

const InfoSection: React.FC<InfoSectionProps> = ({ details }) => {
  return (
    <section id="details" className="py-20 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden transform -translate-y-10 border border-gray-100">
          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            
            <div className="p-8 text-center hover:bg-party-50 transition-colors duration-300">
              <div className="inline-block p-4 rounded-full bg-party-100 text-party-600 mb-4">
                <CalendarIcon />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Data</h3>
              <p className="text-gray-600 font-medium">{details.date}</p>
            </div>

            <div className="p-8 text-center hover:bg-party-50 transition-colors duration-300">
              <div className="inline-block p-4 rounded-full bg-purple-100 text-purple-600 mb-4">
                <ClockIcon />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Horário</h3>
              <p className="text-gray-600 font-medium">{details.time}</p>
            </div>

            <div className="p-8 text-center hover:bg-party-50 transition-colors duration-300">
              <div className="inline-block p-4 rounded-full bg-blue-100 text-blue-600 mb-4">
                <LocationIcon />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Local</h3>
              <p className="text-gray-600 font-medium">{details.location}</p>
              <p className="text-gray-400 text-sm mt-1">{details.address}</p>
            </div>

          </div>
          
          <div className="p-8 bg-gray-50 text-center border-t border-gray-100">
            <h4 className="text-lg font-semibold text-gray-700 mb-2">Dress Code</h4>
            <p className="text-gray-500 italic">Esporte Fino / Casual Chic</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;