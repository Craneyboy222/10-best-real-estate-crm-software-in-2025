/* Analytics utilities */

import { initialize, logEvent } from 'some-analytics-library';

export const initializeAnalytics = (trackingId: string): void => {
  initialize(trackingId);
};

export const trackEvent = (eventName: string, properties?: Record<string, any>): void => {
  logEvent(eventName, properties);
};

export const trackPageView = (url: string): void => {
  logEvent('page_view', { url });
};