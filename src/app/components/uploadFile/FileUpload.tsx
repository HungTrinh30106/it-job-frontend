// Thành phần chọn và tải tệp

"use client";

import type { FilePondFile } from "filepond";
import type { UploadEntry } from "@/types/api";
import { useMemo } from "react";
import FilePondPluginFileValidateType from "filepond-plugin-file-validate-type";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";
import { FilePond, registerPlugin } from "react-filepond";
import "filepond/dist/filepond.min.css";
import "filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css";

registerPlugin(FilePondPluginFileValidateType, FilePondPluginImagePreview);

interface FileUploadProps {
  files: UploadEntry[];
  onUpdateFiles: (files: FilePondFile[]) => void;
  name?: string;
  labelIdle: string;
  acceptedFileTypes?: string[];
  allowMultiple?: boolean;
  maxFiles?: number | null;
  allowReorder?: boolean;
  required?: boolean;
}

// Hiển thị và xử lý tệp tải lên
export const FileUpload = ({
  files,
  onUpdateFiles,
  name = "avatar",
  labelIdle = "+",
  acceptedFileTypes = ["image/*"],
  allowMultiple = false,
  maxFiles = null,
  allowReorder = false,
  required = false,
}: FileUploadProps) => {
  const sources = useMemo(() => files.map((file) => file.source), [files]);
  return (
    <FilePond
      files={sources}
      onupdatefiles={onUpdateFiles}
      name={name}
      labelIdle={labelIdle}
      acceptedFileTypes={acceptedFileTypes}
      allowMultiple={allowMultiple}
      maxFiles={maxFiles}
      allowReorder={allowReorder}
      required={required}
    />
  );
};
