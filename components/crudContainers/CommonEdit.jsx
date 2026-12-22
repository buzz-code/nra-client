import { Edit, SimpleForm, TopToolbar, ListButton, Toolbar, SaveButton } from 'react-admin';
import { useIsReadOnly } from '@shared/utils/readOnlyUtil';

const EditActions = (props) => (
    <TopToolbar {...props}>
        <ListButton />
    </TopToolbar>
);

const EditToolbar = (props) => (
    <Toolbar {...props}>
        <SaveButton />
    </Toolbar>
);

// A read-only user can still open the record (e.g. from a reference link), without a save button.
export const CommonEdit = ({ children, ...props }) => {
    const isReadOnly = useIsReadOnly();

    return (
        <Edit actions={<EditActions />} redirect='list' mutationMode='pessimistic' {...props}>
            <SimpleForm toolbar={isReadOnly ? false : <EditToolbar />}>
                {children}
            </SimpleForm>
        </Edit>
    );
}