/* Event configuration */
export const EVENT_CONFIG = {
  maxListeners: 100, // Maximum number of event listeners
  logEvents: true, // Enable logging for all events
  logFile: 'logs/events.log', // Log file location
  errorHandler: (error: Error) => {
    console.error('Event error:', error);
    // Additional error handling logic
  }
};