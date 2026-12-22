import { getTrialAlert } from '../trialUtil';

const daysFromNow = (days: number) => new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();

describe('getTrialAlert', () => {
    it('shows nothing to an active user without a date', () => {
        expect(getTrialAlert({}, { isPaid: true })).toBeNull();
    });

    it('shows the ended error to a not-active user, whatever the date', () => {
        expect(getTrialAlert({}, { isPaid: false }).type).toBe('error');
        expect(getTrialAlert({}, { isPaid: false, additionalData: { trialEndDate: daysFromNow(60) } }).type).toBe('error');
    });

    it('shows nothing when the date is more than a month away', () => {
        expect(getTrialAlert({}, { isPaid: true, additionalData: { trialEndDate: daysFromNow(60) } })).toBeNull();
    });

    it('warns a paid user within a month, with the custom message', () => {
        expect(getTrialAlert({}, { isPaid: true, additionalData: { trialEndDate: daysFromNow(5), customTrialMessage: 'נשארו {0}' } }))
            .toEqual({ type: 'warning', message: expect.stringMatching(/^נשארו \d+$/) });
    });

    it('still warns on the last day itself', () => {
        expect(getTrialAlert({}, { isPaid: true, additionalData: { trialEndDate: daysFromNow(-0.5) } }).type).toBe('warning');
    });

    it('shows the ended error after the last day', () => {
        expect(getTrialAlert({}, { isPaid: true, additionalData: { trialEndDate: daysFromNow(-2) } }).type).toBe('error');
    });

    it('tells a user marked as read-only, without a payment message', () => {
        const alert = getTrialAlert({}, { isPaid: false, additionalData: { readOnly: true, trialEndDate: daysFromNow(5) } });
        expect(alert).toEqual({ type: 'info', message: expect.stringContaining('לצפייה בלבד') });
        expect(alert.message).not.toContain('תשלום');
    });

    it('hides everything from admin', () => {
        expect(getTrialAlert({ admin: true }, { additionalData: { trialEndDate: daysFromNow(-2) } })).toBeNull();
    });
});
