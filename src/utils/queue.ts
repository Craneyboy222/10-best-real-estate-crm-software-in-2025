import { Queue } from 'bull';

const queue = new Queue('taskQueue');

export function addTaskToQueue(task: object) {
  try {
    queue.add(task);
  } catch (error) {
    console.error('Error adding task to queue:', error);
  }
}

export function processQueue(concurrency: number, processFunction: (job: any) => Promise<void>) {
  try {
    queue.process(concurrency, async (job) => {
      await processFunction(job);
    });
  } catch (error) {
    console.error('Error processing queue:', error);
  }
}