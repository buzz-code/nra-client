import { handleActionSuccess, handleError } from '@shared/utils/notifyUtil';
import { useDataProvider, useListContext, useNotify } from 'react-admin';
import { useMutation } from '@tanstack/react-query';
import { BulkRequestButton } from './BulkRequestButton';
import { useIsReadOnly } from '@shared/utils/readOnlyUtil';

export const BulkActionButton = ({ label, icon, name, defaultRequestValues, reloadOnEnd = false, cacheValues, children }) => {
    const dataProvider = useDataProvider();
    const { selectedIds, onUnselectItems, resource } = useListContext();
    const notify = useNotify();
    const isReadOnly = useIsReadOnly();

    const { mutate, isPending } = useMutation({
        mutationFn: (data) => {
            const params = {
                ...data,
                'extra.ids': selectedIds
            };
            return dataProvider.action(resource, name, params)
                .then(handleActionSuccess(notify))
                .then(() => {
                    onUnselectItems();
                })
                .catch((error) => {
                    handleError(notify)(error);
                    // rethrow so the dialog stays open on failure
                    throw error;
                });
        }
    });

    if (isReadOnly) return null;

    return <BulkRequestButton label={label} name={name} mutate={mutate} isLoading={isPending} icon={icon}
        defaultRequestValues={defaultRequestValues} reloadOnEnd={reloadOnEnd} cacheValues={cacheValues} children={children} />
}
