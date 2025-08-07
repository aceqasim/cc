"use client";
import { useEffect, useState } from "react";

interface Application {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  education: string;
  experience: string;
  motivation: string;
  agreedToTerms: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function ApplicationsList() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await fetch('/api/applications');
        if (!response.ok) {
          throw new Error('Failed to fetch applications');
        }
        const data = await response.json();
        setApplications(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (loading) {
    return <p>Loading applications...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Applications</h1>
      <table className="min-w-full bg-white border border-gray-300">
        <thead>
          <tr>
            <th className="py-2 px-4 border-b">Name</th>
            <th className="py-2 px-4 border-b">Email</th>
            <th className="py-2 px-4 border-b">Phone</th>
            <th className="py-2 px-4 border-b">Education</th>
            <th className="py-2 px-4 border-b">Experience</th>
            <th className="py-2 px-4 border-b">Motivation</th>
            <th className="py-2 px-4 border-b">Agreed to Terms</th>
            <th className="py-2 px-4 border-b">Created At</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app.id}>
              <td className="py-2 px-4 border-b">{`${app.firstName} ${app.lastName}`}</td>
              <td className="py-2 px-4 border-b">{app.email}</td>
              <td className="py-2 px-4 border-b">{app.phone}</td>
              <td className="py-2 px-4 border-b">{app.education}</td>
              <td className="py-2 px-4 border-b">{app.experience}</td>
              <td className="py-2 px-4 border-b">{app.motivation}</td>
              <td className="py-2 px-4 border-b">{app.agreedToTerms ? "Yes" : "No"}</td>
              <td className="py-2 px-4 border-b">{new Date(app.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}