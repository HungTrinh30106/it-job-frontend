// Trang chi tiết doanh nghiệp

import { CompanyDetail } from "./CompanyDetail";

// Hiển thị trang chi tiết doanh nghiệp
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      {/* Chi tiết công ty */}
      <CompanyDetail id={id} />
      {/* Hết Chi tiết công ty */}
    </>
  );
}
