/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import {
  EuiSmallButton,
  EuiSpacer,
  EuiFlexGroup,
  EuiEmptyPrompt,
  EuiFlexItem,
  EuiText,
  EuiLink,
  EuiPanel,
  EuiHorizontalRule,
  EuiTitle,
} from "@elastic/eui";
import { ContentPanel } from "../../../../components/ContentPanel";
import "brace/theme/github";
import "brace/mode/json";
import { ISMTemplate as ISMTemplateData, Policy } from "../../../../../models/interfaces";
import { DOCUMENTATION_URL } from "../../../../utils/constants";
import { ISM_TEMPLATE_INPUT_MAX_WIDTH } from "../../utils/constants";
import ISMTemplate from "../ISMTemplate";
import { convertTemplatesToArray } from "../../utils/helpers";
import { makeId } from "../../../../utils/helpers";
import { i18n } from '@osd/i18n';
interface ISMTemplatesProps {
  policy: Policy;
  onChangePolicy: (policy: Policy) => void;
}

const ISMTemplates = ({ policy, onChangePolicy }: ISMTemplatesProps) => {
  const templates = convertTemplatesToArray(policy.ism_template);
  const addTemplateButton = (
    <EuiSmallButton
      onClick={() => {
        onChangePolicy({ ...policy, ism_template: [...templates, { index_patterns: [], priority: 1 }] });
      }}
      data-test-subj="ism-templates-add-template-button"
    >
      {i18n.translate('indexManagement.policy.addTemplate', { defaultMessage: 'Add template' })}
    </EuiSmallButton>
  );

  return (
    <EuiPanel>
      <EuiFlexGroup gutterSize="xs" alignItems="center">
        <EuiFlexItem grow={false}>
          <EuiTitle size="s">
            <h2>{i18n.translate('indexManagement.policy.ismTemplates', { defaultMessage: 'ISM templates' })}</h2>
          </EuiTitle>
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiText color="subdued">
            <i> – {i18n.translate('indexManagement.policy.optional', { defaultMessage: 'optional' })}</i>
          </EuiText>
        </EuiFlexItem>
      </EuiFlexGroup>

      <EuiText color="subdued" size="xs">
        <p style={{ fontWeight: 350 }}>
          {i18n.translate('indexManagement.policy.specifyISMPatterns', { defaultMessage: 'Specify ISM template patterns that match the index to apply the policy.' })
          }{" "}
          <EuiLink href={DOCUMENTATION_URL} target="_blank" rel="noopener noreferrer">
            {i18n.translate('indexManagement.policy.learnMore', { defaultMessage: 'Learn more' })}
          </EuiLink>
        </p>
      </EuiText>
      <EuiHorizontalRule margin={"xs"} />
      <div style={{ padding: "10px 0px 0px 10px" }}>
        {!!templates.length && (
          <EuiFlexGroup gutterSize="l" alignItems="center">
            <EuiFlexItem style={{ maxWidth: ISM_TEMPLATE_INPUT_MAX_WIDTH }}>
              <EuiText>
                <h5>{i18n.translate('indexManagement.policy.indexPatterns', { defaultMessage: 'Index patterns' })}</h5>
              </EuiText>
            </EuiFlexItem>
            <EuiFlexItem grow={false}>
              <EuiText>
                <h5>{i18n.translate('indexManagement.policy.priority', { defaultMessage: 'Priority' })}</h5>
              </EuiText>
            </EuiFlexItem>
          </EuiFlexGroup>
        )}

        {templates.map((template, idx) => (
          <ISMTemplate
            key={makeId()}
            isFirst={!idx}
            template={template}
            onUpdateTemplate={(template: ISMTemplateData) => {
              onChangePolicy({
                ...policy,
                ism_template: templates
                  .slice(0, idx)
                  .concat(template)
                  .concat(templates.slice(idx + 1)),
              });
            }}
            onRemoveTemplate={() => {
              onChangePolicy({
                ...policy,
                ism_template: templates.slice(0, idx).concat(templates.slice(idx + 1)),
              });
            }}
          />
        ))}

        {!templates.length ? (
          <EuiEmptyPrompt
            title={
              <EuiText size="s">
                <h3>{i18n.translate('indexManagement.policy.noISMTemplates', {
                  defaultMessage: 'No ISM templates',
                })}</h3>
              </EuiText>
            }
            style={{ maxWidth: "37em" }}
            titleSize="s"
            body={
              <p>
                {i18n.translate('indexManagement.policy.noISMTepmlatesDefined', { defaultMessage: 'Your policy currently has no ISM templates defined. Add ISM templates to automatically apply the policy to indices created in the future.' })
                }
              </p>
            }
            actions={addTemplateButton}
          />
        ) : (
          <>
            <EuiSpacer />
            {addTemplateButton}
          </>
        )}
      </div>
    </EuiPanel>
  );
};

export default ISMTemplates;
