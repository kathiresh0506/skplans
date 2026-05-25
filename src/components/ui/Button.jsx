import React from 'react';

const variants = {
  primary:
    'bg-amber-500 hover:bg-amber-600 text-gray-100 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40',
  outline:
    'border-2 border-gray-100 text-gray-100 hover:bg-gray-100 hover:text-[#1a2b48] backdrop-blur-sm',
  dark:
    'bg-[#1a2b48] hover:bg-[#243a5e] text-gray-100 shadow-lg shadow-[#1a2b48]/25',
  'outline-dark':
    'border-2 border-[#1a2b48] text-[#1a2b48] hover:bg-[#1a2b48] hover:text-gray-100',
  ghost:
    'bg-transparent hover:bg-gray-100 text-[#1a2b48]',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  as: Component = 'button',
  ...rest
}) => {
  return (
    <Component
      className={`
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        inline-flex items-center justify-center gap-2
        font-semibold rounded-lg
        transition-all duration-300 ease-in-out
        transform hover:-translate-y-0.5 active:translate-y-0
        focus:outline-none focus:ring-2 focus:ring-amber-500/50
        cursor-pointer whitespace-nowrap
        font-[Poppins]
        ${className}
      `}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Button;
