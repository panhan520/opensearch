/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ChangeEvent } from "react";
import {
  EuiSpacer,
  EuiCompressedFormRow,
  EuiCompressedFieldText,
  EuiTextArea,
  EuiPanel,
  EuiFlexGroup,
  EuiText,
  EuiHorizontalRule,
  EuiTitle,
} from "@elastic/eui";
import "brace/theme/github";
import "brace/mode/json";
import EuiFormCustomLabel from "../EuiFormCustomLabel";
import { i18n } from '@osd/i18n';
interface PolicyInfoProps {
  isEdit: boolean;
  policyId: string;
  policyIdError: string;
  description: string;
  onChangePolicyId: (value: ChangeEvent<HTMLInputElement>) => void;
  onChangeDescription: (value: ChangeEvent<HTMLTextAreaElement>) => void;
}

const PolicyInfo = ({ isEdit, policyId, policyIdError, description, onChangePolicyId, onChangeDescription }: PolicyInfoProps) => (
  <EuiPanel>
    <EuiFlexGroup gutterSize="xs" alignItems="center">
      <EuiTitle size="s">
        <h2>{i18n.translate('indexManagement.policy.policyInfo', { defaultMessage: 'Policy info' })}</h2>
      </EuiTitle>
    </EuiFlexGroup>
    <EuiHorizontalRule margin={"xs"} />
    <EuiFormCustomLabel title={i18n.translate('indexManagement.policy.policyId', { defaultMessage: 'Policy ID' })} helpText={i18n.translate('indexManagement.policy.specifyUniqueId', { defaultMessage: 'Specify a unique and descriptive ID that is easy to recognize and remember.' })
    } />

    <EuiCompressedFormRow isInvalid={!!policyIdError} error={policyIdError}>
      <EuiCompressedFieldText
        disabled={isEdit}
        isInvalid={!!policyIdError}
        placeholder="hot_cold_workflow"
        readOnly={false}
        value={policyId}
        onChange={onChangePolicyId}
        data-test-subj="create-policy-policy-id"
      />
    </EuiCompressedFormRow>

    <EuiSpacer size="m" />

    <EuiFormCustomLabel title={i18n.translate('indexManagement.stateManagementPolicies.table.description', {
      defaultMessage: 'Description',
    })} helpText={i18n.translate('indexManagement.policy.description', {
      defaultMessage: 'Policy description',
    })} />

    <EuiCompressedFormRow isInvalid={false} error={null}>
      <EuiTextArea
        style={{ minHeight: "150px" }}
        compressed={true}
        value={description}
        onChange={onChangeDescription}
        data-test-subj="create-policy-description"
      />
    </EuiCompressedFormRow>
  </EuiPanel>
);

export default PolicyInfo;
