import React from 'react';

const FormInput = ({ text, name, type, placeholder, value, onChange, required }) => {
  return (
    <div className="flex flex-col">
      <label className="text-sm font-medium text-black mb-2">
        {text}
        {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
      />
    </div>
  );
};

export default FormInput;