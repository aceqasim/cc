import { NextApiRequest, NextApiResponse } from 'next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'GET') {
        try {
            // Fetch all applications from the database
            const applications = await prisma.application.findMany({
                orderBy: { createdAt: 'desc' }, // Optional: Order by creation date
            });

            // Return the applications as JSON
            return res.status(200).json(applications);
        } catch (error) {
            console.error('Error fetching applications:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
    } else {
        // Handle unsupported HTTP methods
        return res.status(405).json({ message: 'Method not allowed' });
    }
}
