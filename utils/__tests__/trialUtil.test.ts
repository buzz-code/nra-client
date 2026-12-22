import { getTrialAlert } from '../trialUtil';

const alertFor = (user: any, permissions = {}) => getTrialAlert(permissions, user);

describe('getTrialAlert', () => {
    beforeEach(() => jest.useFakeTimers().setSystemTime(new Date('2026-12-22T10:00:00Z')));
    afterEach(() => jest.useRealTimers());

    it('shows nothing without a date, or when it is more than a month away', () => {
        expect(alertFor(undefined)).toBeNull();
        expect(alertFor({ accessEndDate: null })).toBeNull();
        expect(alertFor({ accessEndDate: '2027-08-31' })).toBeNull();
    });

    it('warns within a month, with the Hebrew and Gregorian date', () => {
        expect(alertFor({ accessEndDate: '2026-12-25' })).toEqual({
            type: 'warning',
            message: 'הגישה למערכת מסתיימת ביום שישי, ט״ו בטבת תשפ״ז (25.12.2026). להמשך השימוש יש להסדיר את התשלום',
        });
    });

    it('still warns on the last day, and shows the ended error from the next one', () => {
        expect(alertFor({ accessEndDate: '2026-12-22' }).type).toBe('warning');
        expect(alertFor({ accessEndDate: '2026-12-21' })).toEqual({ type: 'error', message: expect.stringContaining('לצפייה בלבד') });
    });

    it('uses the custom message, with or without the date', () => {
        expect(alertFor({ accessEndDate: '2027-01-08', accessMessage: 'פתוח עד {תאריך}' }).message).toBe('פתוח עד יום שישי, כ״ט בטבת תשפ״ז (8.1.2027)');
        expect(alertFor({ accessEndDate: '2026-12-01', accessMessage: 'צפייה בלבד' }).message).toBe('צפייה בלבד');
    });

    it('hides everything from admin', () => {
        expect(alertFor({ accessEndDate: '2026-12-01' }, { admin: true })).toBeNull();
    });
});
