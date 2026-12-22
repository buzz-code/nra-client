import { useMemo } from 'react';
import { Menu, useHasDashboard, useResourceDefinitions, usePermissions } from 'react-admin';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import SubMenu from './SubMenu';
import { useIsAdmin } from '@shared/utils/permissionsUtil';
import { filterArrayByParams } from '@shared/utils/filtersUtil';
import { useIsReadOnly } from '@shared/utils/readOnlyUtil';

const CustomMenu = ({ menuGroups, children }) => {
    const resources = useResourceDefinitions();
    const hasDashboard = useHasDashboard();
    const isAdmin = useIsAdmin();
    const isReadOnly = useIsReadOnly();
    const { permissions } = usePermissions();

    const [menuGroupsArr, otherResources] = useMemo(() => {
        const groupsDict = Object.fromEntries(menuGroups.map(item => (
            [item.name, {
                ...item,
                label: 'menu_groups.' + item.name,
                resources: []
            }]
        )));
        const groupsArr = Object.values(groupsDict);
        const otherResources = [];

        for (const resource of Object.values(resources)) {
            if (resource.hasList) {
                const group = resource.options?.menuGroup && groupsDict[resource.options.menuGroup];
                if (group) {
                    group.resources.push(resource.name);
                } else {
                    otherResources.push(<Menu.ResourceItem key={resource.name} name={resource.name} />);
                }
            }
        }

        for (const group of groupsArr) {
            group.children = filterArrayByParams(group.routes ?? [], { isAdmin, permissions, isReadOnly });
            group.children.unshift(...group.resources.map(name => (
                <Menu.ResourceItem key={name} name={name} />
            )));
        }

        return [
            groupsArr,
            otherResources,
        ];
    }, [resources, menuGroups, isAdmin, permissions, isReadOnly]);

    return (
        <Menu>
            {hasDashboard && (
                <Menu.DashboardItem key="default-dashboard-menu-item" leftIcon={<DashboardOutlinedIcon />} />
            )}
            {menuGroupsArr.map(group =>
                group.children.length > 0 && (
                    <SubMenu key={group.name} primaryText={group.label} leftIcon={group.icon}>
                        {group.children}
                    </SubMenu>
                )
            )}
            {otherResources}
            {children}
        </Menu>
    );
};

export default CustomMenu;