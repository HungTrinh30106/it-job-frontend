// Kiểu dữ liệu dùng chung cho các màn hình đọc API.
import type { FilePondFile, FilePondInitialFile } from "filepond";
import type { ApplicationHistoryItem } from "@/app/components/applications/ApplicationHistory";

export type UploadEntry = FilePondFile | FilePondInitialFile;
export type PaginationData = {
  totalPage: number;
  totalRecord: number;
  currentPage: number;
  skip: number;
};

export type UserInfo = {
  id: string;
  fullName: string;
  email: string;
  avatar?: string;
  phone?: string;
};

export type CompanyInfo = {
  id: string;
  companyName: string;
  email: string;
  logo?: string;
  city?: string;
  address?: string;
  phone?: string;
  companyModel?: string;
  companyEmployees?: string;
  workingTime?: string;
  workOverTime?: string;
  description?: string;
  totalJob?: number;
};

export type JobInfo = {
  id: string;
  title: string;
  salaryMin: number;
  salaryMax: number;
  position: string;
  workingForm: string;
  technologies: string[];
  status: string;
  images?: string[];
  description?: string;
  companyId?: string;
  companyName?: string;
  companyLogo?: string;
  companyAddress?: string;
  companyModel?: string;
  companyEmployees?: string;
  companyWorkingTime?: string;
  companyWorkOverTime?: string;
  cityName?: string;
  applicationDeadline?: string | null;
  openings?: number | null;
  isExpired?: boolean;
};

export type ApplicationInfo = {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  salaryMin: number;
  salaryMax: number;
  position: string;
  workingForm: string;
  status: string;
  createdAt: string;
  viewed?: boolean;
  companyName?: string;
  canWithdraw?: boolean;
  allowedNextStatuses?: string[];
  statusHistory?: ApplicationHistoryItem[];
  coverLetter?: string;
  fileCV?: string;
  technologies?: Array<string | { name: string }>;
};

export type CityInfo = { _id: string; name: string };
export type EditorHandle = { getContent: () => string };
