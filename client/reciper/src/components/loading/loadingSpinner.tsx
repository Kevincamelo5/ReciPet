import React from "react";
import './loadingSpinner.css';

export const LoadingSpinner: React.FC = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="3em"
        height="3em"
        className="spinner-svg"
    >
        <circle cx="12" cy="3.5" r="1.5" className="spinner-dot" style={{ animationDelay: '0s' }} />
        <circle cx="16.25" cy="4.64" r="1.5" className="spinner-dot" style={{ animationDelay: '0.2s' }} />
        <circle cx="19.36" cy="7.75" r="1.5" className="spinner-dot" style={{ animationDelay: '0.4s' }} />
        <circle cx="20.5" cy="12" r="1.5" className="spinner-dot" style={{ animationDelay: '0.6s' }} />
        <circle cx="19.36" cy="16.25" r="1.5" className="spinner-dot" style={{ animationDelay: '0.8s' }} />
        <circle cx="16.25" cy="19.36" r="1.5" className="spinner-dot" style={{ animationDelay: '1s' }} />
        <circle cx="12" cy="20.5" r="1.5" className="spinner-dot" style={{ animationDelay: '1.2s' }} />
        <circle cx="7.75" cy="19.36" r="1.5" className="spinner-dot" style={{ animationDelay: '1.4s' }} />
        <circle cx="4.64" cy="16.25" r="1.5" className="spinner-dot" style={{ animationDelay: '1.6s' }} />
        <circle cx="3.5" cy="12" r="1.5" className="spinner-dot" style={{ animationDelay: '1.8s' }} />
        <circle cx="4.64" cy="7.75" r="1.5" className="spinner-dot" style={{ animationDelay: '2s' }} />
        <circle cx="7.75" cy="4.64" r="1.5" className="spinner-dot" style={{ animationDelay: '2.2s' }} />
    </svg>

)