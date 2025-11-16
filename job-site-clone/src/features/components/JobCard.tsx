










import React from "react";
import { MapPin, BarChart3, Briefcase, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Job {
  id: number;
  Company: string;
  Title: string;
  Location: string;
  Level: string;
  Department: string;
  CompanyLogo?: {
    url?: string;
  };
}

interface JobCardProps {
  job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const navigate = useNavigate();
  const { Company, Title, Location, Level, Department, CompanyLogo } = job;
  const logoUrl = CompanyLogo?.url ? `http://localhost:1337${CompanyLogo.url}` : null;

  return (
    <div className="bg-white w-[600px] rounded-2xl border-2 border-blue-500 p-8 hover:shadow-xl transition-shadow relative">
     
      <button
  className="absolute top-6 right-6 text-blue-600 hover:text-blue-700 transition-colors"
  onClick={() => navigate(`/jobs/${job.id}`)}
>
  <ArrowUpRight className="w-6 h-6" />
</button>

      <div className="flex items-start gap-6">
        <div className="bg-gray-50 rounded-2xl flex items-center justify-center min-w-[120px] h-[120px] border">
          {logoUrl ? (
            <img src={logoUrl} alt={Company} className="w-[120px] h-[120px] object-contain" />
          ) : (
            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl font-bold">
              {Company?.charAt(0) ?? "?"}
            </div>
          )}
        </div>

        <div className="flex-1">
          <p className="text-gray-400 uppercase text-sm font-semibold tracking-wider mb-2">{Company}</p>
          <h2 className="text-2xl font-bold text-blue-600 mb-4">{Title}</h2>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span className="text-gray-700 font-medium">{Location}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <span className="text-gray-700 font-medium">{Level}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg">
              <Briefcase className="w-5 h-5 text-blue-600" />
              <span className="text-gray-700 font-medium">{Department}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;










