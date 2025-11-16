

import React, { useEffect, useState } from "react";
import JobCard from "./JobCard";

interface Job {
  id: number;
  documentId: string;
  Company: string;
  Title: string;
  Location: string;
  Level: string;
  Department: string;
  CompanyLogo?: {
    url?: string;
  };
}

interface JobsListProps {
  searchQuery: string;
  jobLevel: string;
  department: string;
  location: string;
}

const JobsList: React.FC<JobsListProps> = ({
  searchQuery,
  jobLevel,
  department,
  location,
}) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:1337/api/jobs?populate=*")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched data:", data);

        const mappedJobs: Job[] = (data?.data || []).map((item: any) => ({
          id: item.id,
          documentId: item.documentId,
          Company: item.Company || "Unknown Company",
          Title: item.Title || "Untitled Job",
          Location: item.Location || "Unspecified",
          Level: item.Level || "N/A",
          Department: item.Department || "N/A",
          CompanyLogo: {
            url: item.CompanyLogo?.url || "",
          },
        }));

        console.log("Mapped jobs:", mappedJobs);
        setJobs(mappedJobs);
        setFilteredJobs(mappedJobs);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);


  useEffect(() => {
    let filtered = [...jobs];

    if (searchQuery) {
      filtered = filtered.filter((job) =>
        job.Company.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (jobLevel) {
      filtered = filtered.filter(
        (job) => job.Level.toLowerCase() === jobLevel.toLowerCase()
      );
    }

    if (department) {
      filtered = filtered.filter(
        (job) => job.Department.toLowerCase() === department.toLowerCase()
      );
    }

    if (location) {
      filtered = filtered.filter(
        (job) => job.Location.toLowerCase() === location.toLowerCase()
      );
    }

    setFilteredJobs(filtered);
  }, [searchQuery, jobLevel, department, location, jobs]);

  if (loading) return <div className="py-12 text-center">Loading jobs...</div>;
  if (error)
    return (
      <div className="py-12 text-center text-red-600">Error: {error}</div>
    );
  if (filteredJobs.length === 0)
    return <div className="py-12 text-center">No jobs found.</div>;

  return (
    <div className="flex flex-col gap-6 mt-8">
      {filteredJobs.map((job) => (
        <JobCard key={job.documentId} job={job} />
      ))}
    </div>
  );
};

export default JobsList;