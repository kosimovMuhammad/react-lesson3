import React from 'react';
import { FaTrash, FaEdit } from 'react-icons/fa';

const ProjectItems1 = ({ item, onDelete, onEdit }) => {
  return (
    <div className="flex flex-col  items-center group  p-4  hover: transition-all duration-300">
      
      <div className="w-full aspect-4/3  mb-4 overflow-hidden rounded-lg bg-gray-50">
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
      </div>

      <div className="text-center w-full">
        <h3 className="text-[14px] font-medium text-gray-500 tracking-tight truncate px-2">
          {item.title}
        </h3>
        <p className="text-[18px] font-bold text-gray-900 mt-1">
          ${item.price}
        </p>
      </div>

      <div className="flex gap-2 w-full mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={() => onEdit(item)} 
          className="flex-1 flex items-center justify-center gap-2 py-2 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 rounded-lg text-xs font-semibold transition-colors border border-yellow-100"
        >
          <FaEdit size={14} /> Edit
        </button>
        
        <button 
          onClick={() => onDelete(item.id)} 
          className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-xs font-semibold transition-colors border border-red-100"
        >
          <FaTrash size={12} /> Delete
        </button>
      </div>

    </div>
  );
};

export default ProjectItems1;