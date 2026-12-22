import { getTrialAlert } from '../trialUtil';

const daysFromNow = (days: number) => new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
const alertFor = (additionalData: any, permissions = {}) => getTrialAlert(permissions, { additionalData });

describe('getTrialAlert', () => {
    afterEach(() => jest.useRealTimers());

    it('shows nothing without a date', () => {
        expect(getTrialAlert({}, undefined)).toBeNull();
        expect(getTrialAlert({}, {})).toBeNull();
        expect(alertFor({ trialEndDate: null })).toBeNull();
    });

    it('shows nothing when the date is more than a month away', () => {
        expect(alertFor({ trialEndDate: daysFromNow(60) })).toBeNull();
    });

    it('warns within a month, and still on the last day itself', () => {
        expect(alertFor({ trialEndDate: daysFromNow(5) }).type).toBe('warning');
        expect(alertFor({ trialEndDate: daysFromNow(-0.5) }).type).toBe('warning');
    });

    it('shows the ended error after the last day', () => {
        const alert = alertFor({ trialEndDate: daysFromNow(-2) });
        expect(alert).toEqual({ type: 'error', message: expect.stringContaining('לצפייה בלבד') });
        expect(alert.message).not.toContain('{');
    });

    it('puts the end date and the days left into the messages', () => {
        jest.useFakeTimers().setSystemTime(new Date('2026-12-22T10:00:00Z'));
        const customTrialMessage = 'עד {תאריך}, נשארו {0}';
        expect(alertFor({ trialEndDate: '2026-12-25', customTrialMessage }).message)
            .toBe('עד יום שישי, ט״ו בטבת תשפ״ז (25.12.2026), נשארו 4');
        expect(alertFor({ trialEndDate: '2027-01-08', customTrialMessage }).message)
            .toBe('עד יום שישי, כ״ט בטבת תשפ״ז (8.1.2027), נשארו 18');
        expect(alertFor({ trialEndDate: '2026-12-20', customTrialEndedMessage: 'נגמר ב{תאריך}' }).message)
            .toBe('נגמר ביום ראשון, י׳ בטבת תשפ״ז (20.12.2026)');
    });

    it('hides everything from admin', () => {
        expect(alertFor({ trialEndDate: daysFromNow(-2) }, { admin: true })).toBeNull();
    });
});
