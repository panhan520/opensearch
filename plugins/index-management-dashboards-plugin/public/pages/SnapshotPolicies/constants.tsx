/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import { SortDirection } from "../../utils/constants";
import { i18n } from "@osd/i18n";
export const DEFAULT_PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

export const DEFAULT_QUERY_PARAMS = {
  from: 0,
  size: 20,
  sortOrder: SortDirection.DESC,
  search: "",
};

export const PROMPT_TEXT = {
  NO_POLICIES: i18n.translate("snapshotManagement.noPolicies", {
    defaultMessage: "There are no existing policies.",
  }),
  LOADING: i18n.translate("snapshotManagement.loadingPolicies", {
    defaultMessage: "Loading policies...",
  }),
};
