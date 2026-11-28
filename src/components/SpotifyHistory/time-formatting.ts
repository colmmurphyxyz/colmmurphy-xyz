const units = [
    { label: "y", seconds: 31536000 },
    { label: "m", seconds: 2592000 },
    { label: "w", seconds: 604800 },
    { label: "d", seconds: 86400 },
    { label: "h", seconds: 3600 },
    { label: "m", seconds: 60 },
    { label: "s", seconds: 1 },
];

export const timeAgo = (date: Date | number) => {
    const time = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
    const { interval, unit } = calculateTimeDifference(time);
    return `${interval}${unit}`;
};

const calculateTimeDifference = (time: number) => {
    for (const { label, seconds } of units) {
        const interval = Math.floor(time / seconds);
        if (interval >= 1) {
            return {
                interval: interval,
                unit: label,
            };
        }
    }
    return {
        interval: 0,
        unit: "",
    };
};
