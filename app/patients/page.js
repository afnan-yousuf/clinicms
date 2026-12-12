"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function readpatient() {
  const baseURL = process.env.BASEURL;
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/patients`)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        if (data.success) {
          setPatients(data.data);
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Image src="/loading.gif" width="200" height="200" alt="Loading..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Patients List</h1>
          <p className="text-secondary mt-1">Manage all patient records.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/patients/new">
            <button className="btn-primary btn-primary-hover flex items-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              New Patient
            </button>
          </Link>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="table-header">Patient ID</th>
                <th className="table-header">Name</th>
                <th className="table-header">Age</th>
                <th className="table-header">Phone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {patients.length > 0 ? (
                patients.map((r, i) => (
                  <tr
                    key={i}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <td className="table-cell font-mono text-sm font-medium">{r.pnum}</td>
                    <td className="table-cell font-medium">{r.name}</td>
                    <td className="table-cell text-secondary">{r.age}</td>
                    <td className="table-cell text-secondary">{r.phone}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    className="table-cell py-8 text-center text-secondary"
                    colSpan={4}
                  >
                    No patients found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
