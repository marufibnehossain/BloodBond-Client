export const getBangladeshDate = () => {
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());
    const year = parts.find(part => part.type === "year")?.value;
    const month = parts.find(part => part.type === "month")?.value;
    const day = parts.find(part => part.type === "day")?.value;
    return `${year}-${month}-${day}`;
};

export const isValidDonationDateTime = (date: string, time: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return false;
    const calendarDate = new Date(`${date}T00:00:00Z`);
    if (Number.isNaN(calendarDate.getTime()) || calendarDate.toISOString().slice(0, 10) !== date) return false;
    const donationDateTime = new Date(`${date}T${time}:00+06:00`);
    return !Number.isNaN(donationDateTime.getTime()) && donationDateTime.getTime() > Date.now();
};

export const formatDonationDate = (date: string) => new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka"
}).format(new Date(`${date}T00:00:00+06:00`));

export const formatDonationTime = (time: string) => new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka"
}).format(new Date(`2000-01-01T${time}:00+06:00`));