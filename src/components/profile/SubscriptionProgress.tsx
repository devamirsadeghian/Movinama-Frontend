"use client";

import { useEffect, useState } from "react";
import LinearProgress from "@mui/material/LinearProgress";

interface SubscriptionProgressProps {
    value: number;
}

export default function SubscriptionProgress({
    value,
}: SubscriptionProgressProps) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setProgress(value);
        }, 500);

        return () => clearTimeout(timer);
    }, [value]);

    return (
        <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
                height: 15,
                borderRadius: 20,
                backgroundColor: "rgba(255, 255, 255, 0.1)",

                "& .MuiLinearProgress-bar": {
                    background: "linear-gradient(to left, #b91c1c, #f87171)",
                    borderRadius: 5,
                    transition: "transform 1s ease-in-out",
                },
            }}
        />
    );
}