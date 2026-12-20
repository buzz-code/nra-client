import { isAdmin } from "./permissionsUtil";
import { AlertColor } from "@mui/material/Alert";

interface TrialUser {
    isPaid?: boolean;
    additionalData?: {
        trialEndDate?: string | number | Date;
        customTrialMessage?: string;
        customTrialEndedMessage?: string;
        customAlertMessage?: string;
        accessEndDate?: string | number | Date;
    };
}

function isShowTrialMessage(permissions: any, user: TrialUser): boolean {
    if (isAdmin(permissions)) return false;
    if (!user) return false;
    if (user.isPaid) return false;
    return true;
}

export function getTrialAlert(permissions: any, user: TrialUser): { type: AlertColor, message: string } {
    // Admin-set per-user notice and access end date, shown even when paid
    if (!isAdmin(permissions) && user?.additionalData) {
        const { customAlertMessage, accessEndDate } = user.additionalData;
        if (accessEndDate && isAccessEnded(accessEndDate)) {
            return {
                type: 'error',
                message: 'הגישה למערכת הסתיימה. לחידוש הגישה יש להסדיר את התשלום',
            }
        }
        if (customAlertMessage || accessEndDate) {
            return {
                type: 'warning',
                message: customAlertMessage || `הגישה למערכת מסתיימת בתאריך ${new Date(accessEndDate).toLocaleDateString('he-IL')}`,
            }
        }
    }

    if (!isShowTrialMessage(permissions, user)) return null;

    if (isTrialEnded(user)) {
        return {
            type: 'error',
            message: getTrialEndedMessage(user),
        }
    }

    const leftDays = getLeftDays(user);
    if (!leftDays) {
        return {
            type: 'info',
            message: 'חשבון חינמי מוגבל בפעילות',
        }
    }

    return {
        type: 'warning',
        message: getTrialMessage(user, leftDays),
    }
}

function getTrialMessage(user: TrialUser, leftDays: number): string {
    if (user.additionalData?.customTrialMessage) {
        return user.additionalData.customTrialMessage.replace('{0}', String(leftDays));
    }
    return `חשבון חינמי, ייסגר בעוד ${leftDays} ימים`;
}

function getTrialEndedMessage(user: TrialUser): string {
    if (user.additionalData?.customTrialEndedMessage) {
        return user.additionalData.customTrialEndedMessage;
    }
    return 'חשבונך נסגר עקב חוסר תשלום';
}

function isTrialEnded(user: TrialUser): boolean {
    if (user.additionalData?.trialEndDate) {
        const trialEndDate = new Date(user.additionalData.trialEndDate);
        return trialEndDate < new Date();
    }
    return false;
}

function getLeftDays(user: TrialUser): number {
    if (user.additionalData?.trialEndDate) {
        const trialEndDate = new Date(user.additionalData.trialEndDate);
        const leftMillis = trialEndDate.getTime() - new Date().getTime();
        return Math.ceil(leftMillis / (1000 * 60 * 60 * 24));
    }
    return null;
}

// accessEndDate is the last day of access (inclusive), same rule as the server
function isAccessEnded(accessEndDate: string | number | Date): boolean {
    const DAY_MS = 24 * 60 * 60 * 1000;
    return Date.now() >= new Date(accessEndDate).getTime() + DAY_MS;
}
