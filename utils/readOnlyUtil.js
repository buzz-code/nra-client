import { useGetIdentity } from 'react-admin';

// The server blocks every write of a read-only user and says why in readOnlyMessage (/profile);
// the client only hides the buttons that would fail.
export const useIsReadOnly = () => {
    const { data: identity } = useGetIdentity();
    return Boolean(identity?.readOnlyMessage);
};
