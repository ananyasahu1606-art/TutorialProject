import 'dotenv/config';
import express from 'express';
import { clerkClient } from '@clerk/clerk-sdk-node'
import { clerkMiddleware, requireAuth, getAuth } from '@clerk/express'

const app = express()
const port = 3000

app.use(clerkMiddleware())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

// If user isn't authenticated, requireAuth() will redirect back to the homepage
app.get('/protected', requireAuth(), async (req, res) => {
  // Use `getAuth()` to get the user's `userId`
  const { userId } = getAuth(req)

  // Use the `getUser()` method to get the user's User object
  const user = await clerkClient.users.getUser(userId)

  return res.json({ user })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
