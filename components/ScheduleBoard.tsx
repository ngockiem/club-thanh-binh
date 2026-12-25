"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CalendarX, CheckCircle2 } from "lucide-react";
import { SCHEDULE_BIKE_OPTIONS, SCHEDULE_ITEMS, type ScheduleItem } from "@/lib/data";
import { SmoothImage } from "@/components/SmoothImage";
import { CustomSelect } from "@/components/CustomSelect";
import { cn } from "@/lib/utils";

type ScheduleFilter = "all" | "open" | "shuttle";
type RegTab = "member" | "guest";

export function ScheduleBoard() {
  const [schedules, setSchedules] = useState<ScheduleItem[]>(SCHEDULE_ITEMS);
  const [filter, setFilter] = useState<ScheduleFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(SCHEDULE_ITEMS[0].id);
  const [regTab, setRegTab] = useState<RegTab>("member");

  // Form fields
  const [memberName, setMemberName] = useState("");
  const [memberPhone, setMemberPhone] = useState("");
  const [memberCode, setMemberCode] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestBike, setGuestBike] = useState(SCHEDULE_BIKE_OPTIONS[0]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const counts = useMemo(() => {
    const open = schedules.filter((s) => s.total - s.booked > 0).length;
    const shuttle = schedules.filter((s) => s.hasShuttle).length;
    return { all: schedules.length, open, shuttle };
  }, [schedules]);

  const filtered = useMemo(() => {
    if (filter === "open") return schedules.filter((s) => s.total - s.booked > 0);
    if (filter === "shuttle") return schedules.filter((s) => s.hasShuttle);
    return schedules;
  }, [filter, schedules]);

  const selected = useMemo(
    () => schedules.find((s) => s.id === selectedId) ?? schedules[0],
    [schedules, selectedId]
  );

  const remaining = Math.max(0, selected.total - selected.booked);
  const isFull = remaining === 0;
  const pct = Math.min(100, Math.round((selected.booked / selected.total) * 100));

  const handleSelectSchedule = (id: string) => {
    setSelectedId(id);
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isFull) return;
    setErrorMsg(null);
    setSuccessMsg(null);

    if (regTab === "member") {
      if (!memberName.trim() || !memberPhone.trim() || !memberCode.trim()) {
        setErrorMsg("Vui lòng điền đầy đủ họ tên, số điện thoại Zalo và mã hội viên.");
        return;
      }
    } else {
      if (!guestName.trim() || !guestPhone.trim()) {
        setErrorMsg("Vui lòng điền họ tên và số điện thoại Zalo để giữ chỗ trải nghiệm.");
        return;
      }
    }

    setSchedules((prev) =>
      prev.map((item) =>
        item.id === selected.id && item.booked < item.total
          ? { ...item, booked: item.booked + 1 }
          : item
      )
    );

    if (regTab === "member") {
      setSuccessMsg(
        `Đã giữ 01 chỗ thành công cho ${memberName.trim()} (${memberCode.trim()})! Ban điều hành sẽ gửi xác nhận qua Zalo trước giờ xuất phát 48 giờ.`
      );
      setMemberName("");
      setMemberPhone("");
      setMemberCode("");
    } else {
      setSuccessMsg(
        `Đã ghi nhận đăng ký trải nghiệm cho ${guestName.trim()} (${guestBike})! Ban điều hành sẽ liên hệ qua Zalo trong 24 giờ.`
      );
      setGuestName("");
      setGuestPhone("");
    }
  };

  return (
    <div className="flex flex-col gap-10">
      {/* Section Header + Filter Pills */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-outline-variant/40">
        <div className="flex flex-col gap-3 max-w-xl">
          <span className="font-label text-label-sm uppercase text-primary">
            DANH SÁCH LỊCH SẮP TỚI
          </span>
          <h2 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface">
            Chọn một lịch trình để xem chỗ trống.
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Lọc lịch trình"
        >
          {(
            [
              { value: "all", label: `Tất cả (${counts.all})` },
              { value: "open", label: `Còn chỗ (${counts.open})` },
              { value: "shuttle", label: `Tuyến xa có xe (${counts.shuttle})` },
            ] as const
          ).map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.value)}
                className={cn(
                  "px-4 py-2 rounded-sm font-label text-label-lg uppercase transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  active
                    ? "bg-primary text-on-primary"
                    : "border border-outline-variant bg-surface text-on-surface-variant hover:border-primary hover:text-primary"
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left List */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {filtered.map((item) => {
            const rem = Math.max(0, item.total - item.booked);
            const full = rem === 0;
            const active = item.id === selected.id;

            return (
              <article
                key={item.id}
                onClick={() => handleSelectSchedule(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectSchedule(item.id);
                  }
                }}
                className={cn(
                  "group cursor-pointer rounded-sm bg-surface p-4 sm:p-5 transition-colors flex flex-col sm:flex-row gap-4 sm:gap-5 items-stretch hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  active
                    ? "border-2 border-primary"
                    : "border border-outline-variant/50"
                )}
              >
                <div className="relative w-full sm:w-36 md:w-40 aspect-[16/10] sm:aspect-[4/3] shrink-0 overflow-hidden rounded-sm bg-surface-container-high">
                  <SmoothImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 160px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col flex-1 min-w-0 justify-between gap-2.5">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-sm bg-surface-container-low font-label text-label-sm uppercase text-primary tabular-nums">
                        {item.date}
                      </span>
                      <span
                        className={cn(
                          "font-label text-label-sm uppercase px-2.5 py-0.5 rounded-sm tabular-nums",
                          full
                            ? "bg-surface-container-high text-on-surface-variant"
                            : "bg-primary-container text-on-primary-container"
                        )}
                      >
                        {full
                          ? `ĐÃ ĐỦ ${item.booked} / ${item.total} CHỖ`
                          : `CÒN ${rem} / ${item.total} CHỖ`}
                      </span>
                    </div>
                    <span className="font-label text-label-sm uppercase text-on-surface-variant">
                      {item.pickupBadge}
                    </span>
                    <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-1 flex items-center justify-between">
                    <span className="font-label text-label-sm uppercase text-primary">
                      {full ? "XEM CHI TIẾT →" : "XEM & ĐĂNG KÝ →"}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Right Sticky Detail & Booking Panel */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="bg-surface rounded-sm border border-outline-variant/60 overflow-hidden shadow-sm"
            >
              <div className="relative h-48 sm:h-56 w-full bg-surface-container-low">
                <SmoothImage
                  src={selected.image}
                  alt={selected.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-on-primary-container/80 via-on-primary-container/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                  <span className="font-label text-label-sm uppercase text-on-primary tabular-nums">
                    {selected.date}
                  </span>
                  <span
                    className={cn(
                      "font-label text-label-sm uppercase px-2.5 py-0.5 rounded-sm tabular-nums",
                      isFull
                        ? "bg-surface-container-high text-on-surface"
                        : "bg-surface-container-lowest text-primary"
                    )}
                  >
                    {isFull
                      ? `ĐÃ ĐỦ ${selected.booked} / ${selected.total} CHỖ`
                      : `CÒN ${remaining} / ${selected.total} CHỖ`}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col gap-5">
                <div className="flex flex-col gap-3">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {selected.title}
                  </h3>

                  {/* Capacity Bar */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-body-sm">
                      <span className="text-on-surface-variant">
                        Đã đăng ký:{" "}
                        <strong className="text-on-surface font-semibold tabular-nums">
                          {selected.booked} hội viên
                        </strong>
                      </span>
                      <span className="text-primary font-medium tabular-nums">
                        Còn trống: {remaining} chỗ
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          isFull ? "bg-on-surface-variant" : "bg-primary"
                        )}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Key Info Rows */}
                <dl className="divide-y divide-outline-variant/40 border-y border-outline-variant/40 text-body-sm">
                  <div className="py-2.5 flex items-start justify-between gap-4">
                    <dt className="text-on-surface-variant shrink-0">Cự ly &amp; nhịp độ</dt>
                    <dd className="text-on-surface font-medium text-right">
                      {selected.distance}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-start justify-between gap-4">
                    <dt className="text-on-surface-variant shrink-0">
                      Tập trung &amp; xuất phát
                    </dt>
                    <dd className="text-on-surface font-medium text-right">
                      {selected.pickup}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-start justify-between gap-4">
                    <dt className="text-on-surface-variant shrink-0">Chi phí tuyến xa</dt>
                    <dd className="text-on-surface font-medium text-right">
                      {selected.fee}
                    </dd>
                  </div>
                </dl>

                <Link
                  href={`/hanh-trinh/${selected.slug}`}
                  className="group btn-outline-anim w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-primary text-primary font-label text-label-sm uppercase hover:bg-primary hover:text-on-primary"
                >
                  <span>XEM CHI TIẾT LỘ TRÌNH &amp; MAP 2D</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                {/* Booking Form */}
                <div className="pt-2 border-t border-outline-variant/40 flex flex-col gap-4">
                  <span className="font-label text-label-sm uppercase text-primary">
                    ĐĂNG KÝ GIỮ CHỖ
                  </span>

                  {isFull ? (
                    <div className="flex items-start gap-3 p-4 rounded-sm bg-surface-container-low border border-outline-variant/60 text-body-sm text-on-surface-variant">
                      <CalendarX
                        className="w-5 h-5 text-on-surface-variant shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p>
                        Chuyến đi này đã đủ sĩ số tối đa. Vui lòng chọn một lịch trình còn chỗ ở danh sách bên cạnh.
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Member vs Guest Tabs */}
                      <div
                        className="grid grid-cols-2 p-1 rounded-sm bg-surface-container-low border border-outline-variant/40"
                        role="tablist"
                        aria-label="Chọn đối tượng đăng ký"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={regTab === "member"}
                          onClick={() => {
                            setRegTab("member");
                            setErrorMsg(null);
                          }}
                          className={cn(
                            "py-2 px-3 rounded-sm font-label text-label-sm uppercase transition-colors cursor-pointer",
                            regTab === "member"
                              ? "bg-surface-container-lowest text-primary shadow-sm"
                              : "text-on-surface-variant hover:text-on-surface"
                          )}
                        >
                          Hội viên
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={regTab === "guest"}
                          onClick={() => {
                            setRegTab("guest");
                            setErrorMsg(null);
                          }}
                          className={cn(
                            "py-2 px-3 rounded-sm font-label text-label-sm uppercase transition-colors cursor-pointer",
                            regTab === "guest"
                              ? "bg-surface-container-lowest text-primary shadow-sm"
                              : "text-on-surface-variant hover:text-on-surface"
                          )}
                        >
                          Không phải hội viên
                        </button>
                      </div>

                      <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
                        {regTab === "member" ? (
                          <>
                            <p className="font-body text-body-sm text-on-surface-variant">
                              Dành cho hội viên đang sinh hoạt tại CLB (Gói Tháng / Năm hoặc Theo buổi).
                            </p>
                            <div className="flex flex-col gap-1.5">
                              <label
                                htmlFor="member-name"
                                className="font-label text-label-sm uppercase text-on-surface-variant"
                              >
                                Họ và tên hội viên
                              </label>
                              <input
                                id="member-name"
                                type="text"
                                value={memberName}
                                onChange={(e) => setMemberName(e.target.value)}
                                placeholder="Ví dụ: Nguyễn Minh Quân"
                                className="w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant/80 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                              />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="flex flex-col gap-1.5">
                                <label
                                  htmlFor="member-phone"
                                  className="font-label text-label-sm uppercase text-on-surface-variant"
                                >
                                  Số điện thoại / Zalo
                                </label>
                                <input
                                  id="member-phone"
                                  type="tel"
                                  value={memberPhone}
                                  onChange={(e) => setMemberPhone(e.target.value)}
                                  placeholder="0901 xxx xxx"
                                  className="w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant/80 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                                />
                              </div>
                              <div className="flex flex-col gap-1.5">
                                <label
                                  htmlFor="member-code"
                                  className="font-label text-label-sm uppercase text-on-surface-variant"
                                >
                                  Mã hội viên
                                </label>
                                <input
                                  id="member-code"
                                  type="text"
                                  value={memberCode}
                                  onChange={(e) => setMemberCode(e.target.value)}
                                  placeholder="TB-2026-042"
                                  className="w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant/80 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                                />
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            <p className="font-body text-body-sm text-on-surface-variant">
                              Đăng ký trải nghiệm 01 buổi cùng đoàn (150.000đ/buổi; tuyến xa có phụ thu xe trung chuyển).
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="flex flex-col gap-1.5">
                                <label
                                  htmlFor="guest-name"
                                  className="font-label text-label-sm uppercase text-on-surface-variant"
                                >
                                  Họ và tên
                                </label>
                                <input
                                  id="guest-name"
                                  type="text"
                                  value={guestName}
                                  onChange={(e) => setGuestName(e.target.value)}
                                  placeholder="Trần Thị Lan"
                                  className="w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant/80 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                                />
                              </div>
                              <div className="flex flex-col gap-1.5">
                                <label
                                  htmlFor="guest-phone"
                                  className="font-label text-label-sm uppercase text-on-surface-variant"
                                >
                                  Số điện thoại / Zalo
                                </label>
                                <input
                                  id="guest-phone"
                                  type="tel"
                                  value={guestPhone}
                                  onChange={(e) => setGuestPhone(e.target.value)}
                                  placeholder="0901 xxx xxx"
                                  className="w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant/80 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                                />
                              </div>
                            </div>
                            <CustomSelect
                              label="Dòng xe đạp sử dụng"
                              name="guestBike"
                              options={SCHEDULE_BIKE_OPTIONS}
                              value={guestBike}
                              onChange={setGuestBike}
                            />
                            <Link
                              href="/lien-he#bao-gia"
                              className="font-body text-body-sm text-primary hover:underline"
                            >
                              Muốn tham gia thường xuyên? Xem biểu phí gói Tháng &amp; Năm →
                            </Link>
                          </>
                        )}

                        {errorMsg && (
                          <p
                            role="alert"
                            className="text-body-sm text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-sm"
                          >
                            {errorMsg}
                          </p>
                        )}

                        {successMsg && (
                          <div
                            role="status"
                            className="flex items-start gap-2.5 p-3.5 rounded-sm bg-primary-container/50 border border-primary/25 text-body-sm text-on-primary-container"
                          >
                            <CheckCircle2
                              className="w-5 h-5 text-primary shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{successMsg}</span>
                          </div>
                        )}

                        <button
                          type="submit"
                          className="group btn-shine w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                        >
                          <span>
                            {regTab === "member"
                              ? "XÁC NHẬN GIỮ CHỖ HỘI VIÊN"
                              : "ĐĂNG KÝ TRẢI NGHIỆM 01 BUỔI"}
                          </span>
                          <ArrowRight
                            className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
    </div>
  );
}
