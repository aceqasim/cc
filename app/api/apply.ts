// pages/api/apply.ts
import { NextApiRequest, NextApiResponse } from 'next'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  const {
    firstName,
    lastName,
    email,
    phone,
    education,
    experience,
    motivation,
    agreedToTerms,
  } = req.body

  try {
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

    return res.status(200).json({ message: 'Application submitted!', application })
  } catch (error: any) {
    return res.status(500).json({ error: error.message })
  }
}
