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
});
