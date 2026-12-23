import { getIndexByJewishMonth, getJewishMonthByIndex, getJewishMonthInHebrew, getJewishMonthsInOrder, toHebrewJewishDate, toJewishDate } from 'jewish-date';

export function getHebrewMonthName(year, monthIndex) {
    if (!year || !monthIndex) return '';
    try {
        const month = getJewishMonthByIndex(monthIndex, year);
        return getJewishMonthInHebrew(month);
    } catch (e) {
        console.error('Error getting Hebrew month name', e);
        return monthIndex;
    }
}

export function getHebrewMonthsList(year) {
    if (!year) return [];

    return getJewishMonthsInOrder(year)
        .map(month => ({ month, index: getIndexByJewishMonth(month) }))
        .filter(({ index }) => index > 0)
        .map(({ month, index }) => ({
            id: index,
            name: getJewishMonthInHebrew(month),
            index,
        }));
}

// e.g. יום שישי, ט״ו בטבת תשפ״ז (25.12.2026)
export function formatHebrewAndGregorianDate(value) {
    const date = new Date(value);
    const { day, monthName, year } = toHebrewJewishDate(toJewishDate(date));
    const weekday = date.toLocaleDateString('he-IL', { weekday: 'long' });
    const gregorian = `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`;
    return `${weekday}, ${day} ב${monthName} ${year.replace(/^ה/, '')} (${gregorian})`;
}
