import { isAdmin } from "./permissionsUtil";
import { AlertColor } from "@mui/material/Alert";

interface TrialUser {
    isPaid?: boolean;
    additionalData?: {
        readOnly?: boolean;
        trialEndDate?: string | number | Date;
        customTrialMessage?: string;
        customTrialEndedMessage?: string;
    };
}

const DAY_MS = 24 * 60 * 60 * 1000;
// The notice shows only when the access end date is this close
const NOTICE_DAYS = 30;

// Same rule as the server: a not-active user (isPaid = false) is always read-only; an active user
// is read-only from the day after additionalData.trialEndDate (last day of access, inclusive).
// No date = no limit and no notice. A user an admin marked as read-only sees only that.
export function getTrialAlert(permissions: any, user: TrialUser): { type: AlertColor, message: string } {
    if (isAdmin(permissions) || !user) return null;
    if (user.additionalData?.readOnly) {
        return {
            type: 'info',
            message: 'המערכת פתוחה לצפייה בלבד: אפשר לראות נתונים, לייצא ולהפיק דוחות, בלי להוסיף או לשנות',
        };
    }
    const trialEndDate = user.additionalData?.trialEndDate;
    if (user.isPaid && !trialEndDate) return null;

    const leftDays = user.isPaid
        ? Math.ceil((new Date(trialEndDate).getTime() + DAY_MS - Date.now()) / DAY_MS)
        : 0;

    if (leftDays <= 0) {
        return {
            type: 'error',
            message: user.additionalData?.customTrialEndedMessage || 'הגישה לעריכה הסתיימה והמערכת פתוחה לצפייה בלבד. לחידוש הגישה יש להסדיר את התשלום',
        }
    }

    if (leftDays > NOTICE_DAYS) return null;

    return {
        type: 'warning',
        message: user.additionalData.customTrialMessage
            ? user.additionalData.customTrialMessage.replace('{0}', String(leftDays))
            : `הגישה למערכת מסתיימת בעוד ${leftDays} ימים (${new Date(trialEndDate).toLocaleDateString('he-IL')})`,
    }
}
