import React from 'react';

const Card = ({ title, children, className = '', ...props }) => {
    return (
        <div className={`bg-white border border-border-color rounded-xl p-6 shadow-[0_4px_6px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_10px_25px_rgba(0,0,0,0.05)] ${className}`} {...props}>
            {title && <h3 className="mt-0 mb-4 text-[1.15rem] text-text-primary border-b border-border-color pb-3 font-semibold">{title}</h3>}
            <div className="text-text-secondary text-[0.95rem] leading-relaxed">
                {children}
            </div>
        </div>
    );
};

export default Card;
