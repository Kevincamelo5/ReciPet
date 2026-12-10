import { useState, useEffect } from "react";
import './loadingScreen.css';
import './loadingSpinner';
import { LoadingSpinner } from "./loadingSpinner";

type LoadingScreenProps = {
    onFinish: () => void;
};

export default function LoadingScreen({ onFinish }: LoadingScreenProps) {
    const [progress, setProgress] = useState(0);
    const [dots, setDots] = useState('');

    //progresive search simulate.
    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => Math.min(prev + Math.random() * 15, 100));
        }, 200);
        return () => clearInterval(interval);
    }, []);

    //delay before to show, then notify the parent
    useEffect(() => {
        if (progress < 100) return;
        const timer = setTimeout(onFinish, 400);
        return () => clearTimeout(timer);
    }, [progress, onFinish]);

    //animated "..." in the loading text
    useEffect(() => {
        const interval = setInterval(() => {
            setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
        }, 500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="loading-screen-container">
            <LoadingSpinner />


            {/* loading text */}
            <p className="loading-text">
                Cargando{dots}
            </p>

            {/* progress bar discret */}
            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                ></div>
            </div>

            {/* 4. adds zone (discret) */}
            <div className="sponsor-area">
                <span className="sponsor-label">Patrocinado por</span>
                <a
                    href="htps://ejemplo.com"
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="sponsor-link"
                >
                    {/** small patrion log */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="1em" height="1em">
                        <path fill="currentColor" d="m31.83 13.366l-1-1.732L28 13.268V10h-2v3.268l-2.83-1.634l-1 1.732L25 15l-2.83 1.634l1 1.732L26 16.732V20h2v-3.268l2.83 1.634l1-1.732L29 15zM22 30h-2v-5a5.006 5.006 0 0 0-5-5H9a5.006 5.006 0 0 0-5 5v5H2v-5a7.01 7.01 0 0 1 7-7h6a7.01 7.01 0 0 1 7 7zM12 4a5 5 0 1 1 0 10a5 5 0 0 1 0-10m0-2a7 7 0 1 0 0 14a7 7 0 0 0 0-14" />
                    </svg>
                </a>
            </div>
        </div>
    );
}