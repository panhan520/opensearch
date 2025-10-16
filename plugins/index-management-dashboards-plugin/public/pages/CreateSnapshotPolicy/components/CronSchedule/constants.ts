/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

import moment from "moment-timezone";
import { i18n } from "@osd/i18n";

export const CRON_SCHEDULE_FREQUENCY_TYPE = [
  {
    value: "hourly", text: i18n.translate('snapshotManagement.frequency.hourly', {
      defaultMessage: 'Hourly',
    })
  },
  {
    value: "daily", text: i18n.translate('snapshotManagement.frequency.daily', {
      defaultMessage: 'Daily',
    })
  },
  {
    value: "weekly", text: i18n.translate('snapshotManagement.frequency.weekly', {
      defaultMessage: 'Weekly',
    })
  },
  {
    value: "monthly", text: i18n.translate('snapshotManagement.frequency.monthly', {
      defaultMessage: 'Monthly',
    })
  },
  {
    value: "custom", text: i18n.translate('snapshotManagement.frequency.custom', {
      defaultMessage: 'Custom (Cron expression)',
    })
  },
];

export const TIMEZONES = moment.tz.names().map((tz) => ({ label: tz, text: tz }));

export const WEEK_DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
