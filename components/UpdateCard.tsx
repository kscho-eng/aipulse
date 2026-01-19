
import React from 'react';
import { BodyUpdate } from '../types';

interface UpdateCardProps {
  update: BodyUpdate;
}

const UpdateCard: React.FC<UpdateCardProps> = ({ update }) => {
  return (
    <div className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all group">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-black text-black leading-tight group-hover:text-blue-600 transition-colors">{update.title}</h3>
        <span className="text-[9px] font-black tracking-widest uppercase px-3 py-1.5 bg-black text-white rounded-full">
          {update.date}
        </span>
      </div>
      <div className="text-sm text-gray-600 leading-relaxed font-medium">
        <p className="whitespace-pre-wrap">{update.summary}</p>
      </div>
      <div className="mt-6 pt-4 border-t border-gray-50 flex justify-end">
         <span className="text-[10px] text-gray-300 font-bold uppercase tracking-tighter">AI Analysis Complete</span>
      </div>
    </div>
  );
};

export default UpdateCard;
