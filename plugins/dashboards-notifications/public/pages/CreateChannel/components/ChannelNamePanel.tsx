/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { EuiCompressedFieldText, EuiCompressedFormRow, EuiCompressedTextArea } from '@elastic/eui';
import React, { useContext } from 'react';
import { ContentPanel } from '../../../components/ContentPanel';
import { CreateChannelContext } from '../CreateChannel';
import { validateChannelName } from '../utils/validationHelper';
import { i18n } from '@osd/i18n';

interface ChannelNamePanelProps {
  name: string;
  setName: (name: string) => void;
  description: string;
  setDescription: (description: string) => void;
}

export function ChannelNamePanel(props: ChannelNamePanelProps) {
  const context = useContext(CreateChannelContext)!;
  return (
    <>
      <ContentPanel
        bodyStyles={{ padding: 'initial' }}
        title={i18n.translate('notifications.nameAndDescription', { defaultMessage: 'Name and description' })}
        titleSize="s"
      >
        <EuiCompressedFormRow
          label={i18n.translate('notifications.channels.name', {
            defaultMessage: 'Name',
          })}
          error={context.inputErrors.name.join(' ')}
          isInvalid={context.inputErrors.name.length > 0}
        >
          <EuiCompressedFieldText
            data-test-subj="create-channel-name-input"
            placeholder={i18n.translate('notifications.enterChannelName', {
              defaultMessage: 'Enter channel name',
            })}
            value={props.name}
            onChange={(e) => props.setName(e.target.value)}
            isInvalid={context.inputErrors.name.length > 0}
            onBlur={() => {
              context.setInputErrors({
                ...context.inputErrors,
                name: validateChannelName(props.name),
              });
            }}
          />
        </EuiCompressedFormRow>
        <EuiCompressedFormRow
          label={
            <span>
              {i18n.translate('notifications.description', { defaultMessage: '描述' })} - <i style={{ fontWeight: 'normal' }}> {i18n.translate('indexManagement.policy.optional', { defaultMessage: 'optional' })}</i>
            </span>
          }
        >
          <>
            <EuiCompressedTextArea
              data-test-subj="create-channel-description-input"
              placeholder={i18n.translate('notifications.channelPurpose', {
                defaultMessage: 'What is the purpose of this channel?',
              })}
              style={{ height: '4.1rem' }}
              value={props.description}
              onChange={(e) => props.setDescription(e.target.value)}
            />
          </>
        </EuiCompressedFormRow>
      </ContentPanel>
    </>
  );
}
