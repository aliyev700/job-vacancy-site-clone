 











import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
  FileText,

  Download,
  MessageCircle,
  Briefcase,
  User,
} from "lucide-react";

interface Application {
  id: number;
  firstName: string;
  lastName: string;
  values: "pending" | "accepted" | "rejected"; 
  createdAt: string;
  feedback?: string; 
  cv?: {
    url: string;
    name: string;
  };
  jobs?: Array<{
    id: number;
    Title: string;
    Company: string;
    Location: string;
  }>;
}

const AppliedJobs: React.FC = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "pending" | "accepted" | "rejected">("all");

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await axios.get("http://localhost:1337/api/job-applications?populate=*");

      const apps = response.data.data.map((item: any) => ({
        id: item.id,
        firstName: item.firstName,
        lastName: item.lastName,
        values: item.values?.toLowerCase().trim() || "pending",
        createdAt: item.createdAt,
        feedback: item.feedback || "",
        cv: item.cv
          ? {
              url: item.cv.url,
              name: item.cv.name,
            }
          : undefined,
        jobs: item.jobs && item.jobs.length > 0 ? item.jobs : undefined,
      }));

      setApplications(apps);
      setLoading(false);
    } catch (err: any) {
      console.error("Error fetching applications:", err);
      setError(err.message);
      setLoading(false);
    }
  };


  const getStatusBadge = (values: string) => {
    const val = values?.toLowerCase().trim();
    switch (val) {
      case "pending":
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
            <Clock className="w-4 h-4" />
            Pending
          </span>
        );
      case "accepted":
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            Accepted
          </span>
        );
      case "rejected":
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
            <XCircle className="w-4 h-4" />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  const filteredApplications =
    filter === "all"
      ? applications
      : applications.filter(
          (app) => (app.values?.toLowerCase().trim() || "") === filter
        );

  const stats = {
    total: applications.length,
    pending: applications.filter((a) => a.values === "pending").length,
    accepted: applications.filter((a) => a.values === "accepted").length,
    rejected: applications.filter((a) => a.values === "rejected").length,
  };

  if (loading) return <div className="py-12 text-center">Loading applications...</div>;
  if (error) return <div className="py-12 text-center text-red-600">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to jobs</span>
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Applied Jobs</h1>
          <p className="text-gray-600">Manage and track all job applications</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <p className="text-sm text-gray-500 mb-1">Total Applications</p>
            <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <p className="text-sm text-gray-500 mb-1">Pending</p>
            <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <p className="text-sm text-gray-500 mb-1">Accepted</p>
            <p className="text-3xl font-bold text-green-600">{stats.accepted}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <p className="text-sm text-gray-500 mb-1">Rejected</p>
            <p className="text-3xl font-bold text-red-600">{stats.rejected}</p>
          </div>
        </div>

       
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1 mb-6 inline-flex gap-1">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === "all" ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            All ({stats.total})
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === "pending" ? "bg-yellow-600 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Pending ({stats.pending})
          </button>
          <button
            onClick={() => setFilter("accepted")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === "accepted" ? "bg-green-600 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Accepted ({stats.accepted})
          </button>
          <button
            onClick={() => setFilter("rejected")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === "rejected" ? "bg-red-600 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Rejected ({stats.rejected})
          </button>
        </div>

         
        <div className="space-y-6 pb-12">
          {filteredApplications.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-16 border border-gray-100 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <Briefcase className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No Applications Found</h3>
              <p className="text-gray-500 text-lg mb-6">
                {filter === "all"
                  ? "Start applying to jobs to see them here"
                  : `No ${filter} applications at the moment`}
              </p>
              <button
                onClick={() => navigate("/")}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all"
              >
                Browse Jobs
              </button>
            </div>
          ) : (
            filteredApplications.map((app, index) => (
              <div
                key={app.id}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1 group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="p-6 lg:p-8">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Left section - Job Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
                              <Briefcase className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                                {app.jobs?.[0]?.Title || "Position"}
                              </h3>
                              <p className="text-gray-600 font-medium">
                                {app.jobs?.[0]?.Company} • {app.jobs?.[0]?.Location}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="ml-4">{getStatusBadge(app.values)}</div>
                      </div>






             
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <User className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Applicant</p>
                            <p className="text-gray-900 font-semibold">
                              {app.firstName} {app.lastName}
                            </p>
                          </div>
                        </div>

                       
                      </div>

                      {app.cv && (
                        <a
                          href={`http://localhost:1337${app.cv.url}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 rounded-xl hover:from-blue-100 hover:to-indigo-100 transition-all font-semibold group/cv border border-blue-200"
                        >
                          <FileText className="w-5 h-5 group-hover/cv:scale-110 transition-transform" />
                          <span>View CV/Resume</span>
                          <Download className="w-4 h-4 opacity-0 group-hover/cv:opacity-100 transition-opacity" />
                        </a>
                      )}
          
                    </div>

                    {/* Right section - Feedback */}
                    <div className="lg:w-80">
                      <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl p-6 border border-gray-200 h-full">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                            <MessageCircle className="w-5 h-5 text-gray-600" />
                          </div>
                          <h4 className="font-bold text-gray-900 text-lg">Feedback</h4>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                          {app.feedback && app.feedback.trim() !== ""
                            ? app.feedback
                            : "No feedback provided yet. Check back later for updates."}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AppliedJobs;















// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   ArrowLeft,
//   Clock,
//   CheckCircle,
//   XCircle,
//   FileText,
//   Calendar,
//   MessageCircle,
//   Briefcase,
//   User,
//   TrendingUp,
//   Filter,
//   Download,
// } from "lucide-react";

// interface Application {
//   id: number;
//   firstName: string;
//   lastName: string;
//   values: "pending" | "accepted" | "rejected";
//   createdAt: string;
//   feedback?: string;
//   cv?: {
//     url: string;
//     name: string;
//   };
//   jobs?: Array<{
//     id: number;
//     Title: string;
//     Company: string;
//     Location: string;
//   }>;
// }

// const AppliedJobs: React.FC = () => {
//   const navigate = useNavigate();
//   const [applications, setApplications] = useState<Application[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [filter, setFilter] = useState<"all" | "pending" | "accepted" | "rejected">("all");

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   const fetchApplications = async () => {
//     try {
//       const response = await axios.get("http://localhost:1337/api/job-applications?populate=*");

//       const apps = response.data.data.map((item: any) => ({
//         id: item.id,
//         firstName: item.firstName,
//         lastName: item.lastName,
//         values: item.values?.toLowerCase().trim() || "pending",
//         createdAt: item.createdAt,
//         feedback: item.feedback || "",
//         cv: item.cv
//           ? {
//               url: item.cv.url,
//               name: item.cv.name,
//             }
//           : undefined,
//         jobs: item.jobs && item.jobs.length > 0 ? item.jobs : undefined,
//       }));

//       setApplications(apps);
//       setLoading(false);
//     } catch (err: any) {
//       console.error("Error fetching applications:", err);
//       setError(err.message);
//       setLoading(false);
//     }
//   };

//   const getStatusBadge = (values: string) => {
//     const val = values?.toLowerCase().trim();
//     switch (val) {
//       case "pending":
//         return (
//           <span className="relative flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-50 to-amber-50 text-yellow-700 rounded-full text-sm font-semibold border border-yellow-200 shadow-sm">
//             <Clock className="w-4 h-4 animate-pulse" />
//             Pending Review
//           </span>
//         );
//       case "accepted":
//         return (
//           <span className="relative flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 rounded-full text-sm font-semibold border border-green-200 shadow-sm">
//             <CheckCircle className="w-4 h-4" />
//             Accepted
//           </span>
//         );
//       case "rejected":
//         return (
//           <span className="relative flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-50 to-rose-50 text-red-700 rounded-full text-sm font-semibold border border-red-200 shadow-sm">
//             <XCircle className="w-4 h-4" />
//             Rejected
//           </span>
//         );
//       default:
//         return null;
//     }
//   };

//   const filteredApplications =
//     filter === "all"
//       ? applications
//       : applications.filter(
//           (app) => (app.values?.toLowerCase().trim() || "") === filter
//         );

//   const stats = {
//     total: applications.length,
//     pending: applications.filter((a) => a.values === "pending").length,
//     accepted: applications.filter((a) => a.values === "accepted").length,
//     rejected: applications.filter((a) => a.values === "rejected").length,
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-gray-600 font-medium">Loading your applications...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
//         <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
//           <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
//             <XCircle className="w-8 h-8 text-red-600" />
//           </div>
//           <h3 className="text-xl font-bold text-gray-900 mb-2">Something went wrong</h3>
//           <p className="text-gray-600 mb-4">{error}</p>
//           <button
//             onClick={fetchApplications}
//             className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       {/* Header with gradient background */}
//       <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
//         <div className="max-w-7xl mx-auto px-4 py-8">
//           <button
//             onClick={() => navigate("/")}
//             className="flex items-center gap-2 text-white/90 hover:text-white mb-6 transition-all hover:gap-3 group"
//           >
//             <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
//             <span className="font-medium">Back to Jobs</span>
//           </button>

//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
//                 Application Dashboard
//               </h1>
//               <p className="text-blue-100 text-lg">Track and manage your job applications</p>
//             </div>
           
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 -mt-6">
//         {/* Stats Cards with hover effects */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
//                 <Briefcase className="w-6 h-6 text-white" />
//               </div>
//               <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total</span>
//             </div>
//             <p className="text-4xl font-bold text-gray-900 mb-1">{stats.total}</p>
//             <p className="text-sm text-gray-500">Applications</p>
//           </div>

//           <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
//                 <Clock className="w-6 h-6 text-white" />
//               </div>
//               <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Pending</span>
//             </div>
//             <p className="text-4xl font-bold text-yellow-600 mb-1">{stats.pending}</p>
//             <p className="text-sm text-gray-500">Under Review</p>
//           </div>

//           <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
//                 <CheckCircle className="w-6 h-6 text-white" />
//               </div>
//               <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Accepted</span>
//             </div>
//             <p className="text-4xl font-bold text-green-600 mb-1">{stats.accepted}</p>
//             <p className="text-sm text-gray-500">Successful</p>
//           </div>

//           <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-rose-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
//                 <XCircle className="w-6 h-6 text-white" />
//               </div>
//               <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Rejected</span>
//             </div>
//             <p className="text-4xl font-bold text-red-600 mb-1">{stats.rejected}</p>
//             <p className="text-sm text-gray-500">Unsuccessful</p>
//           </div>
//         </div>

      

//         {/* Applications List */}
//         <div className="space-y-6 pb-12">
//           {filteredApplications.length === 0 ? (
//             <div className="bg-white rounded-2xl shadow-lg p-16 border border-gray-100 text-center">
//               <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
//                 <Briefcase className="w-12 h-12 text-gray-400" />
//               </div>
//               <h3 className="text-2xl font-bold text-gray-900 mb-2">No Applications Found</h3>
//               <p className="text-gray-500 text-lg mb-6">
//                 {filter === "all"
//                   ? "Start applying to jobs to see them here"
//                   : `No ${filter} applications at the moment`}
//               </p>
//               <button
//                 onClick={() => navigate("/")}
//                 className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all"
//               >
//                 Browse Jobs
//               </button>
//             </div>
//           ) : (
//             filteredApplications.map((app, index) => (
//               <div
//                 key={app.id}
//                 className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1 group"
//                 style={{ animationDelay: `${index * 50}ms` }}
//               >
//                 <div className="p-6 lg:p-8">
//                   <div className="flex flex-col lg:flex-row gap-6">
//                     {/* Left section - Job Info */}
//                     <div className="flex-1">
//                       <div className="flex items-start justify-between mb-4">
//                         <div className="flex-1">
//                           <div className="flex items-center gap-3 mb-2">
//                             <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
//                               <Briefcase className="w-6 h-6 text-white" />
//                             </div>
//                             <div>
//                               <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
//                                 {app.jobs?.[0]?.Title || "Position"}
//                               </h3>
//                               <p className="text-gray-600 font-medium">
//                                 {app.jobs?.[0]?.Company} • {app.jobs?.[0]?.Location}
//                               </p>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="ml-4">{getStatusBadge(app.values)}</div>
//                       </div>






             
//                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//                         <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
//                           <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
//                             <User className="w-5 h-5 text-blue-600" />
//                           </div>
//                           <div>
//                             <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Applicant</p>
//                             <p className="text-gray-900 font-semibold">
//                               {app.firstName} {app.lastName}
//                             </p>
//                           </div>
//                         </div>

                       
//                       </div>

//                       {app.cv && (
//                         <a
//                           href={`http://localhost:1337${app.cv.url}`}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 rounded-xl hover:from-blue-100 hover:to-indigo-100 transition-all font-semibold group/cv border border-blue-200"
//                         >
//                           <FileText className="w-5 h-5 group-hover/cv:scale-110 transition-transform" />
//                           <span>View CV/Resume</span>
//                           <Download className="w-4 h-4 opacity-0 group-hover/cv:opacity-100 transition-opacity" />
//                         </a>
//                       )}
          
//                     </div>

//                     {/* Right section - Feedback */}
//                     <div className="lg:w-80">
//                       <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl p-6 border border-gray-200 h-full">
//                         <div className="flex items-center gap-3 mb-3">
//                           <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
//                             <MessageCircle className="w-5 h-5 text-gray-600" />
//                           </div>
//                           <h4 className="font-bold text-gray-900 text-lg">Feedback</h4>
//                         </div>
//                         <p className="text-gray-700 leading-relaxed">
//                           {app.feedback && app.feedback.trim() !== ""
//                             ? app.feedback
//                             : "No feedback provided yet. Check back later for updates."}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AppliedJobs;