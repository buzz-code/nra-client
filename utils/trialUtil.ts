import { isAdmin } from "./permissionsUtil";
import { formatHebrewAndGregorianDate } from "./hebrew.util";
import { AlertColor } from "@mui/material/Alert";

interface AccessUser {
    accessEndDate?: string;
    accessMessage?: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;
// The notice shows only when the access end date is this close
const NOTICE_DAYS = 30;

const ENDING_MESSAGE = 'הגישה למערכת מסתיימת ב{תאריך}. להמשך השימוש יש להסדיר את התשלום';
const ENDED_MESSAGE = 'הגישה לעריכה הסתיימה ב{תאריך} והמערכת פתוחה לצפייה בלבד. לחידוש הגישה יש להסדיר את התשלום';

// Same rule as the server: read-only from the day after accessEndDate. No date = no limit, no notice.
// {תאריך} in the message is replaced by the date, Hebrew and Gregorian.
export function getTrialAlert(permissions: Record<string, unknown> | undefined, user: AccessUser | undefined): { type: AlertColor, message: string } | null {
    if (isAdmin(permissions) || !user?.accessEndDate) return null;

    const leftMs = new Date(user.accessEndDate).getTime() + DAY_MS - Date.now();
    if (leftMs > NOTICE_DAYS * DAY_MS) return null;

    const isEnded = leftMs <= 0;
    const message = user.accessMessage || (isEnded ? ENDED_MESSAGE : ENDING_MESSAGE);
    return {
        type: isEnded ? 'error' : 'warning',
        message: message.replaceAll('{תאריך}', formatHebrewAndGregorianDate(user.accessEndDate)),
    };
}
