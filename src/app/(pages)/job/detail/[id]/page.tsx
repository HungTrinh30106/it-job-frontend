// Chi tiết việc làm

import { Detail } from "./Detail";

// Hiển thị chi tiết việc làm
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      {/* Chi tiết công việc */}
      <Detail id={id} />
      {/* Hết Chi tiết công việc */}
    </>
  );
}
