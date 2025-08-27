import Queue from 'bull';
import logger from '../utils/logger';

export class QueueService {
  private jobQueue: Queue.Queue;

  constructor() {
    this.jobQueue = new Queue('jobQueue', process.env.REDIS_URL);
    this.processJobs();
  }

  public async addJob(data: any) {
    try {
      await this.jobQueue.add(data);
    } catch (error) {
      logger.error('Error adding job to queue', error);
    }
  }

  private processJobs() {
    this.jobQueue.process(async (job, done) => {
      try {
        // Job processing logic
        done();
      } catch (error) {
        logger.error('Error processing job', error);
        done(new Error('Job processing failed'));
      }
    });
  }
}