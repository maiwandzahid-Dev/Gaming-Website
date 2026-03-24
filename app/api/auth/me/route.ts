import { NextResponse } from 'next/server'
import { getDatabase } from '@/lib/mongodb'
import { getCurrentUser } from '@/lib/auth'
import { ObjectId } from 'mongodb'

export async function GET() {
  try {
    const user = await getCurrentUser()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    const db = await getDatabase()
    const usersCollection = db.collection('users')

    const userData = await usersCollection.findOne(
      { _id: new ObjectId(user.id) },
      { projection: { password: 0 } }
    )

    if (!userData) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      user: {
        id: userData._id.toString(),
        name: userData.name,
        email: userData.email,
        gamertag: userData.gamertag,
        avatar: userData.avatar,
        bio: userData.bio,
        level: userData.level,
        xp: userData.xp,
        achievements: userData.achievements,
        favoriteGames: userData.favoriteGames,
        createdAt: userData.createdAt
      }
    })
  } catch (error) {
    console.error('Get user error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
