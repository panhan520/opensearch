/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { i18n } from "@osd/i18n";
import React, { useState } from "react";
import {
  EuiSmallButton,
  EuiModal,
  EuiModalBody,
  EuiModalFooter,
  EuiModalHeader,
  EuiModalHeaderTitle,
  EuiOverlayMask,
  EuiSmallButtonEmpty,
  EuiFlexGroup,
  EuiFlexItem,
  EuiText,
  EuiCompressedFormRow,
  EuiCompressedRadio,
  EuiPanel,
} from "@elastic/eui";

interface CreatePolicyModalProps {
  isEdit?: boolean;
  onClose: () => void;
  onClickContinue: (visual: boolean) => void;
}

const CreatePolicyModal: React.SFC<CreatePolicyModalProps> = ({ isEdit = false, onClose, onClickContinue }) => {
  const [visual, setVisual] = useState(true);
  return (
    <EuiOverlayMask>
      {/*
      // @ts-ignore */}
      <EuiModal onCancel={onClose} onClose={onClose} maxWidth={600}>
        <EuiModalHeader>
          <EuiModalHeaderTitle>
            <EuiText size="s">
              <h2>
                {i18n.translate("indexManagement.policy.configurationMethod", {
                  defaultMessage: "Configuration method",
                })}
              </h2>
            </EuiText>
          </EuiModalHeaderTitle>
        </EuiModalHeader>

        <EuiModalBody>
          <EuiFlexGroup gutterSize="m" direction="column" style={{ margin: "-4px" }}>
            <EuiFlexItem grow={false}>
              <EuiText size="s" style={{ marginTop: 0 }}>
                <p>
                  {i18n.translate("indexManagement.policy.chooseHow", {
                    defaultMessage: "Choose how you would like to {action} your policy, either using a visual editor or writing JSON.",
                    values: {
                      action: isEdit
                        ? i18n.translate("indexManagement.policy.modify", { defaultMessage: "修改" })
                        : i18n.translate("indexManagement.policy.define", { defaultMessage: "定义" }),
                    },
                  })}
                </p>
              </EuiText>
            </EuiFlexItem>
            <EuiFlexItem grow={false}>
              <EuiFlexGroup>
                <EuiFlexItem>
                  <EuiPanel className={visual ? "selected-radio-panel" : ""}>
                    <EuiCompressedFormRow
                      helpText={`${i18n.translate("indexManagement.policy.useVisualEditor", {
                        defaultMessage: "Use the visual editor to",
                      })} ${
                        isEdit
                          ? i18n.translate("core.euiSuperUpdateButton.updateButtonLabel", {
                              defaultMessage: "update",
                            })
                          : i18n.translate("dashboard.listing.createButtonText", {
                              defaultMessage: "create",
                            })
                      } ${i18n.translate("indexManagement.policy.yourPolicy", {
                        defaultMessage: "your policy",
                      })} ${
                        isEdit
                          ? ""
                          : i18n.translate("indexManagement.policy.usingPredefinedOptions", {
                              defaultMessage: "using pre-defined options.",
                            })
                      }`}
                    >
                      <EuiCompressedRadio
                        id="create-policy-visual"
                        label={i18n.translate("indexManagement.policy.visualEditor", {
                          defaultMessage: "Visual editor",
                        })}
                        checked={visual}
                        onChange={(e) => setVisual(e.target.checked)}
                        data-test-subj="createPolicyModalVisualRadio"
                      />
                    </EuiCompressedFormRow>
                  </EuiPanel>
                </EuiFlexItem>
                <EuiFlexItem>
                  <EuiPanel className={visual ? "" : "selected-radio-panel"}>
                    <EuiCompressedFormRow
                      helpText={`${i18n.translate("indexManagement.policy.useVisualEditor", {
                        defaultMessage: "Use the visual editor to",
                      })} ${
                        isEdit
                          ? i18n.translate("core.euiSuperUpdateButton.updateButtonLabel", {
                              defaultMessage: "update",
                            })
                          : i18n.translate("dashboard.listing.createButtonText", {
                              defaultMessage: "create",
                            })
                      } ${i18n.translate("indexManagement.policy.yourPolicy", {
                        defaultMessage: "your policy",
                      })} ${
                        isEdit
                          ? ""
                          : i18n.translate("indexManagement.policy.usingPredefinedOptions", {
                              defaultMessage: "using pre-defined options.",
                            })
                      }`}
                    >
                      <EuiCompressedRadio
                        id="create-policy-json"
                        label={i18n.translate("indexManagement.policy.visualEditor", {
                          defaultMessage: "Visual editor",
                        })}
                        checked={!visual}
                        onChange={(e) => setVisual(!e.target.checked)}
                        data-test-subj="createPolicyModalJsonRadio"
                      />
                    </EuiCompressedFormRow>
                  </EuiPanel>
                </EuiFlexItem>
              </EuiFlexGroup>
            </EuiFlexItem>
          </EuiFlexGroup>
        </EuiModalBody>

        <EuiModalFooter>
          <EuiFlexGroup justifyContent="flexEnd">
            <EuiFlexItem grow={false}>
              <EuiSmallButtonEmpty onClick={onClose} data-test-subj="createPolicyModalCancelButton">
                {i18n.translate("core.euiHeaderAlert.dismiss", {
                  defaultMessage: "Cancel",
                })}
              </EuiSmallButtonEmpty>
            </EuiFlexItem>
            <EuiFlexItem grow={false}>
              <EuiSmallButton
                onClick={() => {
                  onClose();
                  onClickContinue(visual);
                }}
                fill
                data-test-subj="createPolicyModalContinueButton"
              >
                {i18n.translate("core.euiHeaderAlert.continue", {
                  defaultMessage: "Continue",
                })}
              </EuiSmallButton>
            </EuiFlexItem>
          </EuiFlexGroup>
        </EuiModalFooter>
      </EuiModal>
    </EuiOverlayMask>
  );
};

export default CreatePolicyModal;
