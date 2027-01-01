// Biểu mẫu chỉnh sửa tin tuyển dụng

"use client";

import type { UploadEntry, JobInfo, EditorHandle } from "@/types/api";
import { EditorMCE } from "@/app/components/editor/EditorMCE";
import { FileUpload } from "@/app/components/uploadFile/FileUpload";
import JustValidate from "just-validate";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { positionList, workingFormList } from "@/config/variable";
import { JobLimitsFields, fromVietnamInput } from "@/app/components/job-limits/JobLimitsFields";

// Nạp dữ liệu và gửi thay đổi của tin tuyển dụng
export const JobEditForm = (props: { id: string }) => {
  const { id } = props;
  const editorRef = useRef<EditorHandle | null>(null);
  const [images, setImages] = useState<UploadEntry[]>([]);
  const [isValid, setIsValid] = useState(false);
  const [jobDetail, setJobDetail] = useState<JobInfo | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/detail/${id}`, {
      credentials: "include", // Giữ và cho phép gửi cookie từ frontend lên backend
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.code == "error") {
          toast.error(data.message);
        }
        if (data.code == "success") {
          setJobDetail(data.jobDetail);
          setImages((data.jobDetail.images ?? []).map((source: string) => ({
            source, options: { type: "local" as const },
          })));
        }
      });
  }, [id]);

  useEffect(() => {
    if (jobDetail) {
      //validate dữ liệu
      const validator = new JustValidate("#jobEditForm");

      validator
        .addField("#title", [
          {
            rule: "required",
            errorMessage: "Vui lòng nhập tên công việc!",
          },
          {
            rule: "maxLength",
            value: 500,
            errorMessage: "Tên công ty không được vượt quá 500 ký tự!",
          },
        ])
        .addField("#salaryMin", [
          {
            rule: "minNumber",
            value: 0,
            errorMessage: "Mức lương tối thiểu phải lớn hơn hoặc bằng 0!",
          },
        ])
        .addField("#salaryMax", [
          {
            rule: "minNumber",
            value: 0,
            errorMessage: "Mức lương tối đa phải lớn hơn hoặc bằng 0!",
          },
        ])
        .onFail(() => {
          setIsValid(false);
        })
        .onSuccess(() => {
          setIsValid(true);
        });
      return () => validator.destroy();
    }
  }, [jobDetail]);

  // Kiểm tra và gửi dữ liệu từ biểu mẫu
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (isValid && jobDetail) {
      const title = String(fields.get("title") ?? "");
      const salaryMin = Number(String(fields.get("salaryMin") ?? "") || 0);
      const salaryMax = Number(String(fields.get("salaryMax") ?? "") || 0);
      if (
        !Number.isFinite(salaryMin) || !Number.isFinite(salaryMax) ||
        salaryMin < 0 || salaryMax < 0 ||
        (salaryMin > 0 && salaryMax > 0 && salaryMin > salaryMax)
      ) {
        toast.error("Khoảng lương không hợp lệ");
        return;
      }
      const position = String(fields.get("position") ?? "");
      const workingForm = String(fields.get("workingForm") ?? "");
      const technologies = String(fields.get("technologies") ?? "");
      const description = editorRef.current
        ? editorRef.current.getContent()
        : "";

      const formData = new FormData();
      try {
        formData.append("applicationDeadline", fromVietnamInput(String(fields.get("applicationDeadline") ?? "")));
      } catch {
        toast.error("Hạn ứng tuyển không hợp lệ");
        return;
      }
      formData.append("openings", String(fields.get("openings") ?? ""));
      formData.append("title", title);
      formData.append("salaryMin", String(salaryMin));
      formData.append("salaryMax", String(salaryMax));
      formData.append("position", position);
      formData.append("workingForm", workingForm);
      formData.append("technologies", technologies);
      formData.append("description", description);

      const retainedImages: string[] = [];
      for (const item of images) {
        if (
          typeof item.source === "string" &&
          jobDetail.images?.includes(item.source)
        ) {
          retainedImages.push(item.source);
        } else if ("file" in item && item.file instanceof File) {
          if ("file" in item && item.file instanceof File) formData.append("images", item.file);
        }
      }
      formData.append("retainedImages", JSON.stringify(retainedImages));

      fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/edit/${id}`, {
        method: "PATCH",
        body: formData,
        credentials: "include", // Giữ và cho phép gửi cookie từ frontend lên backend
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.code == "error") {
            toast.error(data.message);
          }
          if (data.code == "success") {
            toast.success(data.message);
          }
        });
    }
  };

  return (
    <>
      {jobDetail && (
        <form
          action=""
          id="jobEditForm"
          onSubmit={handleSubmit}
          className="grid sm:grid-cols-2 grid-cols-1 gap-x-[20px] gap-y-[15px]"
        >
          <JobLimitsFields deadline={jobDetail.applicationDeadline} openings={jobDetail.openings} />
          <div className="sm:col-span-2">
            <label
              htmlFor="title"
              className="block font-[500] text-[14px] text-black mb-[5px]"
            >
              Tên công việc *
            </label>
            <input
              type="text"
              name="title"
              id="title"
              className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
              defaultValue={jobDetail.title}
            />
          </div>
          <div className="">
            <label
              htmlFor="salaryMin"
              className="block font-[500] text-[14px] text-black mb-[5px]"
            >
              Mức lương tối thiểu ($)
            </label>
            <input
              type="number"
              min="0"
              step="any"
              name="salaryMin"
              id="salaryMin"
              className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
              defaultValue={jobDetail.salaryMin}
            />
          </div>
          <div className="">
            <label
              htmlFor="salaryMax"
              className="block font-[500] text-[14px] text-black mb-[5px]"
            >
              Mức lương tối đa ($)
            </label>
            <input
              type="number"
              min="0"
              step="any"
              name="salaryMax"
              id="salaryMax"
              className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
              defaultValue={jobDetail.salaryMax}
            />
          </div>
          <div className="">
            <label
              htmlFor="position"
              className="block font-[500] text-[14px] text-black mb-[5px]"
            >
              Cấp bậc
            </label>
            <select
              name="position"
              id="position"
              className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
              defaultValue={jobDetail.position}
            >
              {positionList.map((item, index) => (
                <option value={item.value} key={index}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
          <div className="">
            <label
              htmlFor="workingForm"
              className="block font-[500] text-[14px] text-black mb-[5px]"
            >
              Hình thức làm việc
            </label>
            <select
              name="workingForm"
              id="workingForm"
              className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
              defaultValue={jobDetail.workingForm}
            >
              {workingFormList.map((item, index) => (
                <option value={item.value} key={index}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="technologies"
              className="block font-[500] text-[14px] text-black mb-[5px]"
            >
              Các công nghệ
            </label>
            <input
              type="text"
              name="technologies"
              id="technologies"
              className="w-[100%] h-[46px] border border-[#DEDEDE] rounded-[4px] py-[14px] px-[20px] font-[500] text-[14px] text-black"
              defaultValue={jobDetail.technologies.join(", ")}
            />
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="images"
              className="block font-[500] text-[14px] text-black mb-[5px]"
            >
              Danh sách ảnh
            </label>
            <FileUpload
              files={images}
              labelIdle="+"
              onUpdateFiles={setImages}
              name="image"
              allowMultiple={true}
              maxFiles={3}
              allowReorder={true}
            />
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="description"
              className="block font-[500] text-[14px] text-black mb-[5px]"
            >
              Mô tả chi tiết
            </label>
            <EditorMCE
              editorRef={editorRef}
              id="description"
              value={jobDetail.description}
            />
          </div>
          <div className="sm:col-span-2">
            <button className="bg-[#0088FF] rounded-[4px] h-[48px] px-[20px] font-[700] text-[16px] text-white cursor-pointer">
              Cập nhật
            </button>
          </div>
        </form>
      )}
    </>
  );
};
