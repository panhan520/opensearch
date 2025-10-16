/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Component } from "react";
import { EuiLink, EuiFlexGrid, EuiSpacer, EuiFlexItem, EuiText, EuiPanel, EuiFlexGroup, EuiHorizontalRule, EuiTitle } from "@elastic/eui";
import { ContentPanel } from "../../../../components/ContentPanel";
import { ModalConsumer } from "../../../../components/Modal";
import { ErrorNotification, ISMTemplate } from "../../../../../models/interfaces";
import JSONModal from "../../../../components/JSONModal";

import { i18n } from '@osd/i18n';

interface PolicySettingsProps {
  policyId: string;
  errorNotification: ErrorNotification | null | undefined;
  primaryTerm: number;
  lastUpdated: number | undefined;
  description: string;
  sequenceNumber: number;
  ismTemplates: ISMTemplate[] | ISMTemplate | null;
}

interface PolicySettingsState { }

export default class PolicySettings extends Component<PolicySettingsProps, PolicySettingsState> {
  render() {
    const { policyId, errorNotification, primaryTerm, lastUpdated, description, sequenceNumber } = this.props;

    const updatedDate = lastUpdated ? new Date(lastUpdated).toLocaleString() : "-";

    let errorNotificationValue: string | JSX.Element = "-";

    if (errorNotification) {
      errorNotificationValue = (
        <ModalConsumer>
          {({ onShow }) => (
            <EuiLink onClick={() => onShow(JSONModal, {
              title: i18n.translate('indexManagement.policy.errorNotification', {
                defaultMessage: 'Error notification',
              }), json: errorNotification
            })}>{i18n.translate('indexManagement.policy.viewCode', {
              defaultMessage: 'View code',
            })
              }</EuiLink>
          )}
        </ModalConsumer>
      );
    }

    const infoItems = [
      {
        term: i18n.translate('indexManagement.policy.name', {
          defaultMessage: 'Policy name',
        }), value: policyId
      },
      {
        term: i18n.translate('indexManagement.policy.errorNotification', {
          defaultMessage: 'Error notification',
        }), value: errorNotificationValue
      },
      {
        term: i18n.translate('indexManagement.policy.primaryTerm', {
          defaultMessage: 'Primary term',
        }), value: primaryTerm
      },
      {
        term: i18n.translate('indexManagement.policy.lastUpdated', {
          defaultMessage: 'Last updated',
        }), value: updatedDate
      },
      {
        term: i18n.translate('indexManagement.policy.description', {
          defaultMessage: 'Policy description',
        }), value: description || "-"
      },
      {
        term: i18n.translate('indexManagement.policy.sequenceNumber', {
          defaultMessage: 'Sequence number',
        }), value: sequenceNumber
      },
    ];

    return (
      <EuiPanel>
        <EuiFlexGroup gutterSize="xs" alignItems="center">
          <EuiTitle size="s">
            <h2>{i18n.translate('indexManagement.policy.settings', {
              defaultMessage: 'Policy settings',
            })}</h2>
          </EuiTitle>
        </EuiFlexGroup>
        <EuiHorizontalRule margin={"xs"} />
        <div>
          <EuiFlexGrid columns={4}>
            {infoItems.map((item) => (
              <EuiFlexItem key={`${item.term}#${item.value}`}>
                <EuiText size="s">
                  <dt>{item.term}</dt>
                  <dd>{item.value}</dd>
                </EuiText>
              </EuiFlexItem>
            ))}
          </EuiFlexGrid>
        </div>
      </EuiPanel>
    );
  }
}
