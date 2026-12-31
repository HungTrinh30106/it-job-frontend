// Trường nhập hạn ứng tuyển và số lượng tuyển

const vietnamOffset = 7 * 60 * 60 * 1000;

// Đổi thời điểm sang định dạng nhập theo giờ Việt Nam
export function toVietnamInput(value?: string | null) {
  if (!value) return "";
  const time = new Date(value).getTime();
  return Number.isFinite(time) ? new Date(time + vietnamOffset).toISOString().slice(0, 16) : "";
}

// Đổi giờ Việt Nam trong biểu mẫu sang thời điểm ISO
export function fromVietnamInput(value: string) {
  if (!value) return "";
  const date = new Date(value + ":00+07:00");
  if (!Number.isFinite(date.getTime())) throw new Error("Hạn ứng tuyển không hợp lệ");
  return date.toISOString();
}

// Hiển thị trường nhập hạn và số lượng tuyển
export function JobLimitsFields({ deadline, openings }: { deadline?: string | null; openings?: number | null }) {
  return (
    <>
      <label className="block text-sm font-medium">
        Hạn ứng tuyển (giờ Việt Nam)
        <input type="datetime-local" name="applicationDeadline" defaultValue={toVietnamInput(deadline)}
          className="mt-1 block w-full rounded border border-gray-300 px-3 py-2" />
      </label>
      <label className="block text-sm font-medium">
        Số lượng cần tuyển
        <input type="number" name="openings" min="1" step="1" defaultValue={openings ?? ""}
          placeholder="Chưa đặt" className="mt-1 block w-full rounded border border-gray-300 px-3 py-2" />
      </label>
    </>
  );
}
