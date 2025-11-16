



import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { MapPin, Briefcase, BarChart3, ArrowLeft, Calendar, Send } from "lucide-react";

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
  createdAt?: string;
}

const JobDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    axios
      .get(`http://localhost:1337/api/jobs?populate=*`)
      .then(res => {
        if (!res.data.data || res.data.data.length === 0) {
          throw new Error("No jobs found");
        }

        const foundJob = res.data.data.find((item: any) => item.id === parseInt(id));
        
        if (!foundJob) {
          throw new Error(`Job with id ${id} not found`);
        }

        const jobData: Job = {
          id: foundJob.id,
          documentId: foundJob.documentId,
          Company: foundJob.Company || "Unknown Company",
          Title: foundJob.Title || "Untitled Job",
          Location: foundJob.Location || "Unspecified",
          Level: foundJob.Level || "N/A",
          Department: foundJob.Department || "N/A",
          CompanyLogo: {
            url: foundJob.CompanyLogo?.url || "",
          },
          createdAt: foundJob.createdAt,
        };

        setJob(jobData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching job:", err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="py-12 text-center">Loading job...</div>;
  if (error) return <div className="py-12 text-center text-red-600">Error: {error}</div>;
  if (!job) return <div className="py-12 text-center">Job not found</div>;

  const logoUrl = job.CompanyLogo?.url ? `http://localhost:1337${job.CompanyLogo.url}` : null;
  const postedDate = job.createdAt ? new Date(job.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Recently';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">See all jobs</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-200">
              <div className="flex items-start gap-6">
                {logoUrl ? (
                  <div className="bg-blue-50 rounded-xl p-4 flex items-center justify-center w-20 h-20">
                    <img src={logoUrl} alt={job.Company} className="w-16 h-16 object-contain" />
                  </div>
                ) : (
                  <div className="w-20 h-20 bg-blue-500 flex items-center justify-center rounded-xl text-white text-3xl font-bold">
                    {job.Company.charAt(0)}
                  </div>
                )}
                
                <div className="flex-1">
                  <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">{job.Company}</p>
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">{job.Title}</h1>
                  
                  <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{job.Location}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm">
                      <Briefcase className="w-4 h-4" />
                      <span>{job.Department}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm">
                      <BarChart3 className="w-4 h-4" />
                      <span>{job.Level}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-gray-600 leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod rure tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>

           
              <div className="mt-6">
                <button
                  onClick={() => navigate(`/apply/${id}`)}
                  className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Apply for this position
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Job description</h2>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>Posted on: {postedDate}</span>
                </div>
              </div>
              
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus augue sagittis erat consectetur este blandit blandit nec mauris pulvinar. Lectus duis amet tortor sit tincidunt rhoncus tincidunt imperdiet penatibus vitae risus, vitae blandit auctor.
                </p>
                <p>
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum nostrud exercitation ullamco laboris nisi ut aliquip.
                </p>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Responsibilities</h3>
                <p className="text-gray-600 mb-4">
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-600">Neque sodales ut etiam sit amet nisl purus non tellus orci ac auctor.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-600">Adipiscing elit ut aliquam purus sit amet viverra suspendisse potenti.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-600">Mauris commodo quis imperdiet massa tincidunt nunc pulvinar.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Job requirements</h3>
                <p className="text-gray-600 mb-4">
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-600">Adipiscing elit ut aliquam purus sit amet viverra suspendisse potenti.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-600">Mauris commodo quis imperdiet massa tincidunt nunc pulvinar.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-600 mt-1">•</span>
                    <span className="text-gray-600">Neque sodales ut etiam sit amet nisl purus non tellus orci ac auctor.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
              {logoUrl ? (
                <div className="bg-blue-50 rounded-xl p-3 flex items-center justify-center w-14 h-14 mb-4">
                  <img src={logoUrl} alt={job.Company} className="w-10 h-10 object-contain" />
                </div>
              ) : (
                <div className="w-14 h-14 bg-blue-500 flex items-center justify-center rounded-xl text-white text-xl font-bold mb-4">
                  {job.Company.charAt(0)}
                </div>
              )}
              
              <h3 className="text-lg font-bold text-gray-900 mb-3">About {job.Company}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Excepteur sint occaecat siter dolor cupidatat non proider sunt in culpa qui official ers.
              </p>
              <button className="w-full py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">
                View company
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
              <div className="bg-blue-50 rounded-xl p-3 flex items-center justify-center w-14 h-14 mb-4">
                <Briefcase className="w-7 h-7 text-blue-600" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-3">Post a job today</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Lorem ipsum dolor sitamater consectetur adipisc metir.
              </p>
              <button className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors mb-2">
                Post a featured job
              </button>
              <button className="w-full text-sm text-gray-500 hover:text-gray-700 transition-colors">
                or post a free job
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;