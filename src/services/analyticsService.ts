import GoogleAnalytics from 'google-analytics';
import logger from '../utils/logger';

export class AnalyticsService {
  private analyticsClient: any;

  constructor() {
    this.analyticsClient = new GoogleAnalytics(process.env.GA_TRACKING_ID);
  }

  public trackPageView(page: string, userId: string) {
    try {
      this.analyticsClient.pageview({
        dp: page,
        uid: userId
      });
    } catch (error) {
      logger.error('Error tracking page view', error);
    }
  }

  public trackEvent(category: string, action: string, label: string, value: number) {
    try {
      this.analyticsClient.event({
        ec: category,
        ea: action,
        el: label,
        ev: value
      });
    } catch (error) {
      logger.error('Error tracking event', error);
    }
  }
}