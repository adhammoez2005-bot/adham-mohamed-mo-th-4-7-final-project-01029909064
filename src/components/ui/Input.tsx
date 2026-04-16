import React from 'react';
import { useField } from 'formik';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconClick?: () => void;
};

export const Input: React.FC<InputProps> = ({ 
  label, 
  icon, 
  rightIcon, 
  onRightIconClick, 
  ...props 
}) => {
  const [field, meta] = useField(props.name);

  return (
    <div className="flex flex-col mb-4">
      <label htmlFor={props.id || props.name} className="mb-2 text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative flex items-center">
        {icon && (
          <div className="absolute left-4 text-gray-400">
            {icon}
          </div>
        )}
        <input
          id={props.id || props.name}
          className={`w-full py-3.5 border rounded-xl bg-gray-50 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:focus:bg-gray-900 ${icon ? 'pl-11' : 'px-4'} ${rightIcon ? 'pr-11' : 'pr-4'} ${
            meta.touched && meta.error 
              ? 'border-red-300 focus:border-red-500' 
              : 'border-gray-200 focus:border-primary'
          }`}
          {...field}
          {...props}
        />
        {rightIcon && (
          <button 
            type="button" 
            onClick={onRightIconClick}
            className="absolute right-4 text-gray-400 hover:text-gray-600 focus:outline-none transition-colors"
          >
            {rightIcon}
          </button>
        )}
      </div>
      {meta.touched && meta.error && (
        <div className="text-red-500 text-xs mt-1.5 ml-1 font-medium">{meta.error}</div>
      )}
    </div>
  );
};

