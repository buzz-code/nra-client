import { getTrialAlert } from '../trialUtil';

describe('getTrialAlert customAlertMessage', () => {
    const user = { isPaid: true, additionalData: { customAlertMessage: 'הגישה מסתיימת' } };

    it('shows custom alert to paid user', () => {
        expect(getTrialAlert({}, user)).toEqual({ type: 'warning', message: 'הגישה מסתיימת' });
    });

    it('hides custom alert from admin', () => {
        expect(getTrialAlert({ admin: true }, user)).toBeNull();
    });

    it('shows nothing to paid user without custom alert', () => {
        expect(getTrialAlert({}, { isPaid: true })).toBeNull();
    });

    const daysFromNow = (days: number) => new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();

    it('shows ended error after access end date', () => {
        expect(getTrialAlert({}, { isPaid: true, additionalData: { accessEndDate: daysFromNow(-2), customAlertMessage: 'x' } }).type).toBe('error');
    });

    it('shows custom warning on the access end date itself', () => {
        expect(getTrialAlert({}, { isPaid: true, additionalData: { accessEndDate: daysFromNow(-0.5), customAlertMessage: 'x' } })).toEqual({ type: 'warning', message: 'x' });
    });
});
