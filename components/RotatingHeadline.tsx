'use client';

import { useState, useEffect } from 'react';

const headlines = [
    "Discover Your Next",
    "Never Miss a",
    "Time for a",
    "Ready for a",
    "Score Your Next",
    "Hunt for a",
    "Catch Every",
    "Wait for a",
    "Track Your Next",
    "Find Your Perfect"
];

const RotatingHeadline = () => {
    const [currentHeadline, setCurrentHeadline] = useState(headlines[0]);

    useEffect(() => {
        // Rotate headlines every 5 seconds
        const intervalId = setInterval(() => {
            setCurrentHeadline(current => {
                const currentIndex = headlines.indexOf(current);
                const nextIndex = (currentIndex + 1) % headlines.length;
                return headlines[nextIndex];
            });
        }, 5000);

        // Cleanup interval on component unmount
        return () => clearInterval(intervalId);
    }, []);

    return (
        <h1 className="head-text">
            {currentHeadline}
            <span className="text-primary"> PriceDrop</span>
        </h1>
    );
};

export default RotatingHeadline;