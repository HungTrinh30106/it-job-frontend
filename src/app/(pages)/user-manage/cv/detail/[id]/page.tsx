// Chi tiết đơn ứng tuyển phía ứng viên

import { Detail } from "./Detail";

// Hiển thị chi tiết đơn ứng tuyển phía ứng viên
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      {/* Chi tiết CV */}
      <div className="py-[60px]">
        <div className="contain">
          <Detail id={id} />
        </div>
      </div>
      {/* Hết Chi tiết CV */}
    </>
  );
}
