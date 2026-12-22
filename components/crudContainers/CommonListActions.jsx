import { useMemo, useContext } from 'react';
import { CreateButton, TopToolbar, FilterButton, useListContext, useResourceContext, useResourceDefinition, FilterContext, SelectColumnsButton } from 'react-admin';
import { ResourceImportButton } from '@shared/components/crudContainers/ResourceImportButton';
import { ResourceExportButton } from './ResourceExportButton';
import { AddToDashboardButton } from './AddToDashboardButton';
import { AdvancedSortButton } from './AdvancedSort';
import { useIsReadOnly } from '@shared/utils/readOnlyUtil';

export const CommonListActions = ({ importer, configurable, children, ...props }) => {
    const {
        sort,
        filterValues,
        exporter,
        total,
        refetch,
    } = useListContext(props);
    const resource = useResourceContext(props);
    const { hasCreate } = useResourceDefinition(props);
    const isReadOnly = useIsReadOnly();
    const filters = useContext(FilterContext);
    const { hasCreate: _, ...restProps } = props;

    return useMemo(
        () => (
            <TopToolbar {...restProps}>
                {filters && <FilterButton />}
                <AdvancedSortButton />
                {hasCreate && !isReadOnly && <CreateButton />}
                {children}
                {configurable && <SelectColumnsButton />}
                <AddToDashboardButton />
                {exporter !== false && (
                    <ResourceExportButton
                        disabled={total === 0}
                        resource={resource}
                        sort={sort}
                        filterValues={filterValues}
                    />
                )}
                {importer?.fields && (
                    <ResourceImportButton
                        resource={resource}
                        refetch={refetch}
                        fields={importer.fields}
                        datagrid={importer.datagrid}
                    />
                )}
                {importer?.updateFields && (
                    <ResourceImportButton
                        resource={resource}
                        refetch={refetch}
                        fields={importer.updateFields}
                        datagrid={importer.datagrid}
                        update
                    />
                )}
            </TopToolbar>
        ),
        /* eslint-disable react-hooks/exhaustive-deps */
        [
            resource,
            filterValues,
            filters,
            total,
            sort,
            exporter,
            hasCreate,
            isReadOnly,
        ]
    );
}
