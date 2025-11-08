import { monitorDeposits } from "../jobs/monitorJob";
import cron from 'node-cron';

cron.schedule('* * * * *', async () => {
    console.log('Running cron job every minutes');
    await monitorDeposits();
})