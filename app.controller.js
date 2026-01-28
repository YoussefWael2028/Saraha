import { connectDB } from './src/DB/DBconnection.js';
import messageRouter from './src/modules/messages/messages.controller.js';
import userRouter from './src/modules/users/User.controller.js';


const bootstrap = async (app, express) => {
  app.use(express.json());
  app.use('/user', userRouter);
  app.use('/messages',messageRouter)
 
  try {
    await connectDB();
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Database connection error:', error);
  }
};

export default bootstrap;
