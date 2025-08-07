import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(req: Request) {
  try {
    const body = await req.json()
    
    const {
      firstName,
      lastName,
      email,
      phone,
      education,
      experience,
      motivation,
      agreedToTerms,
    } = body

    // Basic validation
    if (!firstName || !lastName || !email || !phone || !education || !experience || !motivation) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    if (agreedToTerms !== true) {
      return NextResponse.json(
        { error: 'You must agree to the terms and conditions' },
        { status: 400 }
      )
    }

    // Check if email already exists
    const existingApplication = await prisma.application.findUnique({
      where: { email }
    })

    if (existingApplication) {
      return NextResponse.json(
        { error: 'An application with this email already exists' },
        { status: 400 }
      )
    }

    // Create new application
    const application = await prisma.application.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        education,
        experience,
        motivation,
        agreedToTerms,
      },
    })

    return NextResponse.json({
      success: true,
      data: application,
      message: 'Application submitted successfully!'
    })

  } catch (error) {
    console.error('Error submitting application:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
