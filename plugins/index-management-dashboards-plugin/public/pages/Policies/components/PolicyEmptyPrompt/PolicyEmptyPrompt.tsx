/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { EuiSmallButton, EuiEmptyPrompt, EuiText } from "@elastic/eui";
import { ROUTES } from "../../../../utils/constants";
import { ModalConsumer } from "../../../../components/Modal";
import CreatePolicyModal from "../../../../components/CreatePolicyModal";
import { i18n } from "@osd/i18n";

export const TEXT = {
  RESET_FILTERS: i18n.translate("indexManagement.policy.resetFilters", {
    defaultMessage: "There are no policies matching your applied filters. Reset your filters to view your policies.",
  }),
  NO_POLICIES: i18n.translate("indexManagement.policy.noPolicies", {
    defaultMessage: "There are no existing policies. Create a policy to apply to your indices.",
  }),
  LOADING: i18n.translate("indexManagement.policy.loading", {
    defaultMessage: "Loading policies...",
  }),
};

const getMessagePrompt = ({ filterIsApplied, loading }: PolicyEmptyPromptProps) => {
  if (loading) return TEXT.LOADING;
  if (filterIsApplied) return TEXT.RESET_FILTERS;
  return TEXT.NO_POLICIES;
};

const getActions: React.SFC<PolicyEmptyPromptProps> = ({ history, filterIsApplied, loading, resetFilters }) => {
  if (loading) {
    return null;
  }
  if (filterIsApplied) {
    return (
      <EuiSmallButton fill onClick={resetFilters} data-test-subj="policyEmptyPromptRestFilters">
        Reset Filters
      </EuiSmallButton>
    );
  }

  const onClickCreate = (visual: boolean): void => {
    history.push(`${ROUTES.CREATE_POLICY}${visual ? "?type=visual" : ""}`);
  };

  return (
    <ModalConsumer>
      {({ onShow }) => (
        <EuiSmallButton iconType="plus" fill onClick={() => onShow(CreatePolicyModal, { history, onClickContinue: onClickCreate })}>
          {i18n.translate("indexManagement.stateManagementPolicies.createPolicyButton", {
            defaultMessage: "Create policy",
          })}
        </EuiSmallButton>
      )}
    </ModalConsumer>
  );
};

interface PolicyEmptyPromptProps {
  filterIsApplied: boolean;
  loading: boolean;
  resetFilters: () => void;
  history: any;
}

const PolicyEmptyPrompt: React.SFC<PolicyEmptyPromptProps> = (props) => (
  <EuiEmptyPrompt
    style={{ maxWidth: "45em" }}
    body={
      <EuiText size="s">
        <p>{getMessagePrompt(props)}</p>
      </EuiText>
    }
    actions={getActions(props)}
  />
);

export default PolicyEmptyPrompt;
