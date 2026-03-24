import { NextResponse } from 'next/server'
import { getDatabase } from '@/lib/mongodb'
import { getCurrentUser } from '@/lib/auth'
import { ObjectId } from 'mongodb'
import { z } from 'zod'

const updateSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').optional(),
  gamertag: z.string().min(3, 'Gamertag must be at least 3 characters').max(20).optional(),
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
  avatar: z.string().url().optional(),
})

export async function PUT(request: Request) {
  try {
    const user = await getCurrentUser()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    const body = await request.json()
    
    // Validate input
    const result = updateSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      )
    }

    const updateData = result.data
    const db = await getDatabase()
    const usersCollection = db.collection('users')

    // Check if gamertag is taken (if being updated)
    if (updateData.gamertag) {
      const existingUser = await usersCollection.findOne({
        gamertag: updateData.gamertag,
        _id: { $ne: new ObjectId(user.id) }
      })
      
      if (existingUser) {
        return NextResponse.json(
          { error: 'Gamertag is already taken' },
          { status: 400 }
        )
      }
    }

    // Update user
    await usersCollection.updateOne(
      { _id: new ObjectId(user.id) },
      { 
        $set: {
          ...updateData,
          updatedAt: new Date()
        }
      }
    )

    return NextResponse.json({
      message: 'Profile updated successfully'
    })
  } catch (error) {
    console.error('Update user error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
