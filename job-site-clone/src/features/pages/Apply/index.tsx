import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, Upload, CheckCircle, User } from "lucide-react";

interface Job {
  id: number;
  Company: string;
  Title: string;
  Location: string;
}

const ApplyJob: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
  });

  const [cvFile, setCvFile] = useState<File | null>(null);

  useEffect(() => {
    if (!id) return;

    axios
      .get(`http://localhost:1337/api/jobs?populate=*`)
      .then(res => {
        const foundJob = res.data.data.find((item: any) => item.id === parseInt(id));

        if (!foundJob) {
          throw new Error(`Job with id ${id} not found`);
        }

        setJob({
          id: foundJob.id,
          Company: foundJob.Company || "Unknown Company",
          Title: foundJob.Title || "Untitled Job",
          Location: foundJob.Location || "Unspecified",
        });
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching job:", err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCvFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      let cvId = null;
      if (cvFile) {
        const formDataFile = new FormData();
        formDataFile.append("files", cvFile);

        const uploadResponse = await axios.post(
          "http://localhost:1337/api/upload",
          formDataFile
        );

        cvId = uploadResponse.data[0].id;
      }

      const applicationData = {
        data: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          cv: cvId,
          jobs: [Number(id)],  
          values: "pending",    
        },
      };

      await axios.post(
        "http://localhost:1337/api/job-applications",
        applicationData
      );

      setSuccess(true);
      setTimeout(() => {
        navigate("/applied-jobs");
      }, 2000);
    } catch (err: any) {
      console.error("Error submitting application:", err);
      setError(err.response?.data?.error?.message || "Failed to submit application");
      setSubmitting(false);
    }
  };

  if (loading) return <div className="py-12 text-center">Loading...</div>;
  if (error && !job) return <div className="py-12 text-center text-red-600">Error: {error}</div>;
  if (!job) return <div className="py-12 text-center">Job not found</div>;

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-200 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h2>
            <p className="text-gray-600 mb-6">
              Your application for {job.Title} at {job.Company} has been successfully submitted.
            </p>
            <p className="text-sm text-gray-500">Redirecting to Applied Jobs...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <button
          onClick={() => navigate(`/job/${id}`)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to job</span>
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white">
            <h1 className="text-3xl font-bold mb-2">Apply for Position</h1>
            <p className="text-blue-100 text-lg">{job.Title}</p>
            <p className="text-blue-200 text-sm">{job.Company} • {job.Location}</p>
          </div>

        
          <form onSubmit={handleSubmit} className="p-8">
            <div className="space-y-6">
             
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4" />
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="John"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4" />
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Upload className="w-4 h-4" />
                  Upload CV/Resume *
                </label>
                <div className="relative">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                </div>
                {cvFile && (
                  <p className="mt-2 text-sm text-green-600 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    {cvFile.name}
                  </p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  Accepted formats: PDF, DOC, DOCX (Max 5MB)
                </p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

            
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => navigate(`/job/${id}`)}
                  className="flex-1 py-3 px-6 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 px-6 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
                >
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplyJob;
