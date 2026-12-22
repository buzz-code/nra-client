import { isAdmin } from "./permissionsUtil";
import { formatHebrewAndGregorianDate } from "./hebrew.util";
import { AlertColor } from "@mui/material/Alert";

interface TrialUser {
    additionalData?: {
        trialEndDate?: string | number | Date;
        customTrialMessage?: string;
        customTrialEndedMessage?: string;
    };
}

const DAY_MS = 24 * 60 * 60 * 1000;
// The notice shows only when the access end date is this close
const NOTICE_DAYS = 30;

const DEFAULT_MESSAGE = 'הגישה למערכת מסתיימת ב{תאריך}';
const DEFAULT_ENDED_MESSAGE = 'הגישה לעריכה הסתיימה ב{תאריך} והמערכת פתוחה לצפייה בלבד. לחידוש הגישה יש להסדיר את התשלום';

// Same rule as the server: read-only from the day after additionalData.trialEndDate (last day of
// access, inclusive). No date = no limit and no notice.
// Messages may contain {תאריך} (the end date, Hebrew and Gregorian) and {0} (days left).
export function getTrialAlert(permissions: any, user: TrialUser): { type: AlertColor, message: string } {
    const { trialEndDate, customTrialMessage, customTrialEndedMessage } = user?.additionalData ?? {};
    if (isAdmin(permissions) || !trialEndDate) return null;

    const leftDays = Math.ceil((new Date(trialEndDate).getTime() + DAY_MS - Date.now()) / DAY_MS);
    if (leftDays > NOTICE_DAYS) return null;

    const isEnded = leftDays <= 0;
    const template = isEnded
        ? customTrialEndedMessage || DEFAULT_ENDED_MESSAGE
        : customTrialMessage || DEFAULT_MESSAGE;

    return {
        type: isEnded ? 'error' : 'warning',
        message: template
            .replaceAll('{תאריך}', formatHebrewAndGregorianDate(trialEndDate))
            .replaceAll('{0}', String(Math.max(leftDays, 0))),
    };
}
