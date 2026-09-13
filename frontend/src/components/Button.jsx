import React from 'react';

const Button = ({ children, onClick, type = 'button', variant = 'primary', className = '', disabled, ...props }) => {
    
    let variantClass = '';
    if (variant === 'primary') {
        variantClass = 'bg-accent-primary text-white hover:bg-accent-hover hover:-translate-y-[1px] hover:shadow-[0_4px_10px_rgba(99,102,241,0.2)]';
    } else if (variant === 'secondary') {
        variantClass = 'bg-white text-text-primary border border-border-color hover:bg-slate-50 hover:border-slate-300';
    } else if (variant === 'danger') {
        variantClass = 'bg-red-500 text-white hover:bg-red-600 hover:-translate-y-[1px] hover:shadow-[0_4px_10px_rgba(239,68,68,0.2)]';
    }

    const baseClass = 'px-6 py-3 border-none rounded-lg text-[0.95rem] font-medium cursor-pointer transition-all duration-200 inline-flex items-center justify-center gap-2';
    const disabledClass = 'opacity-60 cursor-not-allowed hover:transform-none hover:shadow-none';

    return (
        <button 
            type={type} 
            onClick={onClick} 
            disabled={disabled}
            className={`${baseClass} ${variantClass} ${disabled ? disabledClass : ''} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
