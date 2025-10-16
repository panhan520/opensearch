/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { EuiFlexGroup, EuiFlexItem, EuiSmallButtonEmpty, EuiSmallButton } from "@elastic/eui";
import { i18n } from "@osd/i18n";
interface FlyoutFooterProps {
  edit: boolean;
  action: string;
  disabledAction?: boolean;
  onClickCancel: () => void;
  onClickAction: () => void;
  save?: boolean;
  restore?: boolean;
  text?: string;
}

const FlyoutFooter = ({ edit, action, disabledAction = false, onClickCancel, onClickAction, save, restore, text }: FlyoutFooterProps) => (
  <EuiFlexGroup justifyContent="flexEnd" gutterSize="s">
    <EuiFlexItem grow={false}>
      <EuiSmallButtonEmpty onClick={onClickCancel} flush="left" data-test-subj="flyout-footer-cancel-button">
        {i18n.translate("dataSourcesManagement.editDataSource.cancelLabel", { defaultMessage: "Cancel" })}
      </EuiSmallButtonEmpty>
    </EuiFlexItem>
    <EuiFlexItem grow={false}>
      <EuiSmallButton disabled={disabledAction} onClick={onClickAction} fill data-test-subj="flyout-footer-action-button">
        {text
          ? text
          : restore
          ? "Restore snapshot"
          : !save
          ? `${
              edit ? i18n.translate("common.add", { defaultMessage: "Add" }) : i18n.translate("common.add", { defaultMessage: "Add" })
            } ${action}`
          : save
          ? i18n.translate("common.save", { defaultMessage: "Save" })
          : i18n.translate("common.create", { defaultMessage: "Create" })}
      </EuiSmallButton>
    </EuiFlexItem>
  </EuiFlexGroup>
);

export default FlyoutFooter;
