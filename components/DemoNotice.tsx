export function DemoNotice() {
  return (
    <div className="demo-notice" role="note" aria-label="Thông báo trang web mẫu">
      <div className="demo-notice-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/NK.svg"
          alt="NK làm web"
          width={42}
          height={20}
          className="demo-notice-logo"
        />
        <span>
          Đây là trang web mẫu — nội dung không có thực và là sản phẩm của{" "}
          <a
            href="https://nklamweb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-white underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-sm"
          >
            <strong>NK làm web</strong>
          </a>
          .
        </span>
      </div>
    </div>
  );
}
