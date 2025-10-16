/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  EuiContext,
  EuiBasicTable,
  EuiSmallButton,
  EuiEmptyPrompt,
  EuiHealth,
  EuiHorizontalRule,
  EuiLink,
  EuiTableFieldDataColumnType,
  EuiTableSortingType,
  EuiTitle,
  SortDirection,
  EuiText,
} from '@elastic/eui';
import { Criteria } from '@elastic/eui/src/components/basic_table/basic_table';
import { Pagination } from '@elastic/eui/src/components/basic_table/pagination_bar';
import _ from 'lodash';
import React from 'react';
import { RouteComponentProps } from 'react-router-dom';
import { ChannelItemType, TableState } from '../../../models/interfaces';
import {
  ContentPanel,
  ContentPanelActions,
} from '../../components/ContentPanel';
import { CoreServicesContext } from '../../components/coreServices';
import { NotificationService } from '../../services';
import {
  BREADCRUMBS,
  ROUTES,
  setBreadcrumbs,
} from '../../utils/constants';
import {
  CHANNEL_TYPE,
} from '../../../common/constants';
import { getErrorMessage } from '../../utils/helpers';
import { DEFAULT_PAGE_SIZE_OPTIONS } from '../Notifications/utils/constants';
import { ChannelActions } from './components/ChannelActions';
import { ChannelControls } from './components/ChannelControls';
import { ChannelFiltersType } from './types';
import { DataSourceMenuProperties } from '../../services/DataSourceMenuContext';
import MDSEnabledComponent, {
  isDataSourceChanged,
  isDataSourceError,
} from '../../components/MDSEnabledComponent/MDSEnabledComponent';
import PageHeader from "../../components/PageHeader/PageHeader"
import { getUseUpdatedUx } from '../../services/utils/constants';
import { TopNavControlButtonData } from 'src/plugins/navigation/public';
import { i18n } from '@osd/i18n';

interface ChannelsProps extends RouteComponentProps, DataSourceMenuProperties {
  notificationService: NotificationService;
}

interface ChannelsState extends TableState<ChannelItemType>, DataSourceMenuProperties {
  filters: ChannelFiltersType;
}

export class Channels extends MDSEnabledComponent<ChannelsProps, ChannelsState> {
  static contextType = CoreServicesContext;
  columns: EuiTableFieldDataColumnType<ChannelItemType>[];

  constructor(props: ChannelsProps) {
    super(props);
    const state: ChannelsState = {
      total: 0,
      from: 0,
      size: 10,
      search: '',
      filters: {},
      sortField: 'name',
      sortDirection: SortDirection.ASC,
      items: [],
      selectedItems: [],
      loading: true,
    };

    this.state = state;

    this.columns = [
      {
        field: 'name',
        name: i18n.translate('notifications.channels.name', {
          defaultMessage: 'Name',
        }),
        sortable: true,
        truncateText: true,
        render: (name: string, item: ChannelItemType) => (
          <EuiLink href={`#${ROUTES.CHANNEL_DETAILS}/${item.config_id}`}>
            {name}
          </EuiLink>
        ),
      },
      {
        field: 'is_enabled',
        name: i18n.translate('notifications.channels.status', {
          defaultMessage: 'Notification status',
        }),
        sortable: true,
        render: (enabled: boolean) => {
          const color = enabled ? 'success' : 'subdued';
          const label = enabled ? i18n.translate('notifications.channels.active', {
            defaultMessage: 'Active',
          }) : i18n.translate('notifications.channels.mute', {
            defaultMessage: 'Mute',
          });
          return <EuiHealth color={color}>{label}</EuiHealth>;
        },
      },
      {
        field: 'config_type',
        name: i18n.translate('notifications.channels.description', {
          defaultMessage: 'type',
        }),
        sortable: true,
        truncateText: false,
        render: (type: string) => _.get(CHANNEL_TYPE, type, '-'),
      },
      {
        field: 'description',
        name: i18n.translate('notifications.channels.description', {
          defaultMessage: 'Description',
        }),
        sortable: true,
        truncateText: true,
        render: (description: string) => description || '-',
      },
    ];

    this.refresh = this.refresh.bind(this);
  }

  async componentDidMount() {
    setBreadcrumbs([
      BREADCRUMBS.NOTIFICATIONS,
      BREADCRUMBS.CHANNELS,
    ]);
    window.scrollTo(0, 0);
    await this.refresh();
  }

  async componentDidUpdate(prevProps: ChannelsProps, prevState: ChannelsState) {
    const prevQuery = this.getQueryObjectFromState(prevState);
    const currQuery = this.getQueryObjectFromState(this.state);

    if (!_.isEqual(prevQuery, currQuery)) {
      await this.refresh();
    }
    if (isDataSourceChanged(this.props, prevProps)) {
      await this.refresh();
    }
  }

  getQueryObjectFromState(state: ChannelsState) {
    const config_type = _.isEmpty(state.filters.type)
      ? Object.keys(CHANNEL_TYPE) // by default get all channels but not email senders/groups
      : state.filters.type;
    const queryObject: any = {
      from_index: state.from,
      max_items: state.size,
      query: state.search,
      config_type,
      sort_field: state.sortField,
      sort_order: state.sortDirection,
    };
    if (state.filters.state != undefined)
      queryObject.is_enabled = state.filters.state;
    return queryObject;
  }

  async refresh() {
    this.setState({ loading: true });
    try {
      const queryObject = this.getQueryObjectFromState(this.state);
      const channels = await this.props.notificationService.getChannels(
        queryObject
      );
      this.setState({ items: channels.items, total: channels.total });
    } catch (error) {
      if (isDataSourceError(error)) {
        this.setState({ items: [], total: 0 });
      }
      this.context.notifications.toasts.addDanger(
        getErrorMessage(error, i18n.translate('notifications.loadChannelsError', {
          defaultMessage: 'There was a problem loading channels.',
        }))
      );
    }
    this.setState({ loading: false });
  }

  onTableChange = ({
    page: tablePage,
    sort,
  }: Criteria<ChannelItemType>): void => {
    const { index: page, size } = tablePage!;
    const { field: sortField, direction: sortDirection } = sort!;
    this.setState({ from: page * size, size, sortField, sortDirection });
  };

  onSelectionChange = (selectedItems: ChannelItemType[]): void => {
    this.setState({ selectedItems });
  };

  onSearchChange = (search: string): void => {
    this.setState({ from: 0, search });
  };

  onFiltersChange = (filters: ChannelFiltersType): void => {
    this.setState({ from: 0, filters });
  };

  render() {
    const filterIsApplied = !!this.state.search;
    const page = Math.floor(this.state.from / this.state.size);

    const pagination: Pagination = {
      pageIndex: page,
      pageSize: this.state.size,
      pageSizeOptions: DEFAULT_PAGE_SIZE_OPTIONS,
      totalItemCount: this.state.total,
    };

    const sorting: EuiTableSortingType<ChannelItemType> = {
      sort: {
        direction: this.state.sortDirection,
        field: this.state.sortField,
      },
    };

    const selection = {
      selectable: () => true,
      onSelectionChange: this.onSelectionChange,
    };

    const headerControls = [
      {
        id: 'Create Channel',
        label: i18n.translate('breadcrumbs.createChannel', {
          defaultMessage: 'Create channel',
        }),
        iconType: 'plus',
        fill: true,
        href: `#${ROUTES.CREATE_CHANNEL}`,
        testId: 'createButton',
        controlType: 'button',
      } as TopNavControlButtonData,
    ];

    const totalChannels = (
      <EuiTitle size="m">
        <h2>({this.state.total})</h2>
      </EuiTitle>
    )

    const channelActionsComponent = <ChannelActions
      selected={this.state.selectedItems}
      setSelected={(selectedItems: ChannelItemType[]) => this.setState({ selectedItems })}
      items={this.state.items}
      setItems={(items: ChannelItemType[]) => this.setState({ items })}
      refresh={this.refresh} />;

    const channelControlsComponent = <ChannelControls
      onSearchChange={this.onSearchChange}
      filters={this.state.filters}
      onFiltersChange={this.onFiltersChange} />;
    const i18nMapping = {
      "euiTablePagination.rowsPerPage": "每页行数",
      "euiTablePagination.rowsPerPageOption": "{rowsPerPage} 行",
      "euiTablePagination.pageOfTotal": "第 {page} 页，共 {total} 页",
    };
    const basicTableComponent = <EuiContext i18n={{ mapping: i18nMapping }}>
      <EuiBasicTable
        columns={this.columns}
        items={this.state.items}
        itemId="config_id"
        isSelectable={true}
        selection={selection}
        noItemsMessage={<EuiEmptyPrompt
          title={<EuiText size="s"><h2>{i18n.translate('notifications.channels.noChannels', {
            defaultMessage: 'No channels to display',
          })}</h2></EuiText>}
          body={<EuiText size="s">{i18n.translate('notifications.channels.needCreate', {
            defaultMessage: 'To send or receive notifications, you will need to create a notification channel.',
          })}</EuiText>}
          actions={<EuiSmallButton href={`#${ROUTES.CREATE_CHANNEL}`}>
            {i18n.translate('notifications.channels.create', {
              defaultMessage: 'Create channel',
            })}
          </EuiSmallButton>} />}
        onChange={this.onTableChange}
        pagination={pagination}
        sorting={sorting}
        tableLayout="auto"
        loading={this.state.loading} />
    </EuiContext>


    return (
      <>
        {getUseUpdatedUx() ? (
          <>
            <PageHeader
              appRightControls={headerControls}
              appLeftControls={[{ renderComponent: totalChannels }]}
            />
            <ContentPanel panelStyles={{ padding: this.state.total < 1 ? '16px 16px 0px' : '16px' }}>
              <div style={{ marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {channelControlsComponent}
                  <div style={{ marginLeft: '16px' }}>
                    {channelActionsComponent}
                  </div>
                </div>
              </div>
              <EuiHorizontalRule margin="s" />
              {basicTableComponent}
            </ContentPanel>
          </>
        ) : (
          <ContentPanel
            actions={
              <ContentPanelActions
                actions={[
                  {
                    component: channelActionsComponent,
                  },
                  {
                    component: (
                      <EuiSmallButton fill href={`#${ROUTES.CREATE_CHANNEL}`}>
                        {i18n.translate('notifications.channels.create', {
                          defaultMessage: 'Create channel',
                        })}
                      </EuiSmallButton>
                    ),
                  },
                ]}
              />
            }
            bodyStyles={{ padding: 'initial' }}
            title={i18n.translate('notifications.channels.list', {
              defaultMessage: 'Channels',
            })}
            titleSize="s"
            total={this.state.total}
          >
            {channelControlsComponent}
            <EuiHorizontalRule margin="s" />
            {basicTableComponent}
          </ContentPanel>
        )}
      </>

    );
  }
};

