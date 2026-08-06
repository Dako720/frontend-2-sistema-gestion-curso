import React from 'react';

const StatCard = ({ title, total }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <p className="text-sm uppercase text-slate-500">{title}</p>
      <p className="text-3xl font-bold mt-3">{total}</p>
    </div>
  );
};

export default StatCard;