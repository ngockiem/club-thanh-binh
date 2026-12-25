import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="w-full px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-xl mx-auto text-center flex flex-col items-center gap-5">
        <span className="font-label text-label-sm uppercase text-primary">
          404 · KHÔNG TÌM THẤY TRANG
        </span>
        <h1 className="font-editorial text-editorial-lg-mobile md:text-editorial-lg text-on-surface">
          Cung đường này chưa có trên bản đồ.
        </h1>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          Đường dẫn bạn truy cập không tồn tại hoặc đã được chuyển sang địa chỉ khác. Hãy quay về trang chủ để tiếp tục khám phá cùng CLB Đạp xe Thanh Bình.
        </p>
        <Link
          href="/"
          className="btn-shine inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-on-primary-container"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>VỀ TRANG CHỦ</span>
        </Link>
      </div>
    </section>
  );
}
