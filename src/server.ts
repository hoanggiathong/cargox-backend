import dotenv from 'dotenv'
import app from './app'
import { connectDatabase } from './config/database'

dotenv.config()

const bootstrap = async () => {
  try {
    await connectDatabase()

    const port = process.env.PORT || 8080

    app.listen(port, () => {
      console.log(`Server started at port ${port}`)
    })
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

bootstrap()