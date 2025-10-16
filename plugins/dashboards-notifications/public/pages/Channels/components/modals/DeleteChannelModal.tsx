/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  EuiSmallButton,
  EuiSmallButtonEmpty,
  EuiCompressedFieldText,
  EuiFlexGroup,
  EuiFlexItem,
  EuiModal,
  EuiModalBody,
  EuiModalFooter,
  EuiModalHeader,
  EuiModalHeaderTitle,
  EuiOverlayMask,
  EuiSpacer,
  EuiText,
} from '@elastic/eui';
import React, { useContext, useState } from 'react';
import { SERVER_DELAY } from '../../../../../common';
import { ChannelItemType } from '../../../../../models/interfaces';
import { CoreServicesContext } from '../../../../components/coreServices';
import { ModalRootProps } from '../../../../components/Modal/ModalRoot';
import { i18n } from '@osd/i18n';

interface DeleteChannelModalProps extends ModalRootProps {
  selected: ChannelItemType[];
  refresh?: () => void;
  href?: string;
  onClose: () => void;
}

export const DeleteChannelModal = (props: DeleteChannelModalProps) => {
  if (!props.selected.length) return null;

  const coreContext = useContext(CoreServicesContext)!;
  const [input, setInput] = useState('');
  const num = props.selected.length;
  const name = num >= 2 ? `${num} channels` : props.selected[0].name;
  const message = i18n.translate('notifications.deleteConfirm', {
    defaultMessage: `Delete {channels} permanently? Any notify actions will no longer be able to send notifications using {channels}.`,
    values: {
      channels: num >= 2 ? 'the following channels' : name,
    },
  });

  return (
    <EuiOverlayMask>
      <EuiModal onClose={props.onClose} maxWidth={500}>
        <EuiModalHeader>
          <EuiModalHeaderTitle>
            <EuiText size="s">
              <h2>
                {i18n.translate('notifications.deleteSingle', {
                  defaultMessage: 'Delete {name}?',
                  values: { name },
                })}
              </h2>
            </EuiText>
          </EuiModalHeaderTitle>
        </EuiModalHeader>
        <EuiModalBody>
          <EuiText size="s">{message}</EuiText>
          {num >= 2 && (
            <>
              <EuiSpacer />
              {props.selected.map((channel, i) => (
                <EuiText
                  key={`channel-list-item-${i}`}
                  style={{ marginLeft: 20 }}
                  size="s"
                >
                  <li>{channel.name}</li>
                </EuiText>
              ))}
            </>
          )}
          <EuiSpacer />
          <EuiText size="s">
            {i18n.translate('notifications.confirmDeleteFieldPart1', {
              defaultMessage: 'To confirm delete, type',
            })}{' '}
            <i>delete</i>
            {i18n.translate('notifications.confirmDeleteFieldPart2', {
              defaultMessage: 'in the field.',
            })}
          </EuiText>
          <EuiCompressedFieldText
            placeholder="delete"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </EuiModalBody>
        <EuiModalFooter>
          <EuiFlexGroup justifyContent="flexEnd">
            <EuiFlexItem grow={false}>
              <EuiSmallButtonEmpty onClick={props.onClose}>
                {i18n.translate('embeddableApi.customizePanel.modal.cancel', {
                  defaultMessage: 'Cancel',
                })}
              </EuiSmallButtonEmpty>
            </EuiFlexItem>
            <EuiFlexItem grow={false}>
              <EuiSmallButton
                fill
                data-test-subj="delete-channel-modal-delete-button"
                color="danger"
                onClick={async () => {
                  props.services.notificationService
                    .deleteConfigs(
                      props.selected.map((channel) => channel.config_id)
                    )
                    .then((resp) => {
                      coreContext.notifications.toasts.addSuccess(
                        i18n.translate('notifications.deleteSuccess', {
                          defaultMessage: `${
                            props.selected.length > 1
                              ? props.selected.length + ' channels'
                              : 'Channel ' + props.selected[0].name
                          } successfully deleted.`,
                          values: {
                            count: props.selected.length,
                            name: props.selected[0]?.name,
                          },
                        })
                      );
                      props.onClose();
                      if (props.href)
                        setTimeout(
                          () => (location.hash = props.href!),
                          SERVER_DELAY
                        );
                      else if (props.refresh)
                        setTimeout(() => props.refresh!(), SERVER_DELAY);
                    })
                    .catch((error) => {
                      coreContext.notifications.toasts.addError(
                        error?.body || error,
                        {
                          title: i18n.translate('notifications.deleteFailed', {
                            defaultMessage:
                              'Failed to delete one or more channels.',
                          }),
                        }
                      );
                      props.onClose();
                    });
                }}
                disabled={input !== 'delete'}
              >
                {i18n.translate('notifications.channels.delete', {
                  defaultMessage: 'Delete',
                })}
              </EuiSmallButton>
            </EuiFlexItem>
          </EuiFlexGroup>
        </EuiModalFooter>
      </EuiModal>
    </EuiOverlayMask>
  );
};
