import { isAdmin } from "./permissionsUtil";
import { AlertColor } from "@mui/material/Alert";

interface TrialUser {
    isPaid?: boolean;
    additionalData?: {
        trialEndDate?: string | number | Date;
        customTrialMessage?: string;
        customTrialEndedMessage?: string;
    };
}

const DAY_MS = 24 * 60 * 60 * 1000;
// The notice shows only when the access end date is this close
const NOTICE_DAYS = 30;

// additionalData.trialEndDate is the user's last day of access (inclusive), for every user,
// paid or not - same rule as the server. No date means no limit and no notice.
export function getTrialAlert(permissions: any, user: TrialUser): { type: AlertColor, message: string } {
    if (isAdmin(permissions)) return null;
    const trialEndDate = user?.additionalData?.trialEndDate;
    if (!trialEndDate) return null;

    const accessEnd = new Date(trialEndDate).getTime() + DAY_MS;
    const leftDays = Math.ceil((accessEnd - Date.now()) / DAY_MS);

    if (leftDays <= 0) {
        return {
            type: 'error',
            message: user.additionalData.customTrialEndedMessage || 'הגישה למערכת הסתיימה. לחידוש הגישה יש להסדיר את התשלום',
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
