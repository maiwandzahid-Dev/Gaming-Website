import { NextResponse } from 'next/server'
import { getDatabase } from '@/lib/mongodb'
import { hashPassword, generateToken, setAuthCookie } from '@/lib/auth'
import { z } from 'zod'

const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  gamertag: z.string().min(3, 'Gamertag must be at least 3 characters').max(20, 'Gamertag must be less than 20 characters')
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    // Validate input
    const result = signupSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      )
    }

    const { name, email, password, gamertag } = result.data

    const db = await getDatabase()
    const usersCollection = db.collection('users')

    // Check if user already exists
    const existingUser = await usersCollection.findOne({ 
      $or: [{ email }, { gamertag }] 
    })
    
    if (existingUser) {
      const field = existingUser.email === email ? 'email' : 'gamertag'
      return NextResponse.json(
        { error: `User with this ${field} already exists` },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await hashPassword(password)

    // Create user
    const newUser = {
      name,
      email,
      password: hashedPassword,
      gamertag,
      avatar: null,
      bio: '',
      level: 1,
      xp: 0,
      achievements: [],
      favoriteGames: [],
      friends: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }

    const insertResult = await usersCollection.insertOne(newUser)

    // Generate JWT token
    const token = generateToken({
      id: insertResult.insertedId.toString(),
      email,
      name,
      gamertag
    })

    // Set auth cookie
    await setAuthCookie(token)

    return NextResponse.json({
      message: 'Account created successfully',
      user: {
        id: insertResult.insertedId.toString(),
        name,
        email,
        gamertag
      }
    })
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
