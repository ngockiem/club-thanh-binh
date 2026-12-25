"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Info, Mail, MapPin, Phone } from "lucide-react";
import {
  BIKE_OPTIONS,
  CLUB_INFO,
  PLAN_SELECT_OPTIONS,
  PRICING_PLANS,
} from "@/lib/data";
import { CustomSelect } from "@/components/CustomSelect";
import { cn } from "@/lib/utils";

export function ContactExperience() {
  const [selectedPlan, setSelectedPlan] = useState(PLAN_SELECT_OPTIONS[0]);
  const [selectedBike, setSelectedBike] = useState(BIKE_OPTIONS[0]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChoosePlan = (planValue: string) => {
    setSelectedPlan(planValue);
    setSubmitted(false);
    const el = document.getElementById("dang-ky");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !phone.trim()) {
      setErrorMsg("Vui lòng nhập họ và tên cùng số điện thoại Zalo để CLB liên hệ lại.");
      return;
    }

    setSubmitted(true);
    setFullName("");
    setPhone("");
    setNote("");
  };

  return (
    <>
      {/* PRICING SECTION */}
      <section
        id="bao-gia"
        className="w-full px-6 md:px-10 py-16 md:py-24 bg-surface-container-low border-t border-outline-variant/40"
      >
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-8 border-b border-outline-variant/40">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-primary">
                BÁO GIÁ THAM GIA THÀNH VIÊN
              </span>
              <h2 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface text-balance">
                Ba gói sinh hoạt rõ ràng, minh bạch chi phí.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Phí thành viên được dùng trực tiếp cho công tác dẫn đoàn, hậu cần nước uống – trạm dừng cà phê và hỗ trợ kỹ thuật dọc đường.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <article
                key={plan.id}
                className={cn(
                  "h-full bg-surface rounded-sm p-7 md:p-8 flex flex-col justify-between gap-8",
                  plan.highlighted
                    ? "border-2 border-primary"
                    : "border border-outline-variant/50"
                )}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-label text-label-sm uppercase text-primary">
                      {plan.label}
                    </span>
                    <span
                      className={cn(
                        "font-label text-label-sm uppercase",
                        plan.highlighted
                          ? "px-2.5 py-1 rounded-sm bg-primary-container text-on-primary-container"
                          : "text-on-surface-variant"
                      )}
                    >
                      {plan.tag}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5 pb-5 border-b border-outline-variant/40">
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-2 pt-1 flex-wrap">
                      <span
                        className={cn(
                          "font-editorial text-editorial-md-mobile md:text-editorial-md tabular-nums",
                          plan.highlighted ? "text-primary" : "text-on-surface"
                        )}
                      >
                        {plan.price}
                      </span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {plan.period}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty pt-1">
                      {plan.description}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-3 font-body text-body-md text-on-surface-variant">
                    {plan.features.map((feat) => (
                      <li key={feat.text} className="flex items-start gap-2.5">
                        {feat.isNote ? (
                          <Info
                            className="w-[18px] h-[18px] text-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <CheckCircle2
                            className="w-[18px] h-[18px] text-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <span>{feat.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleChoosePlan(plan.selectValue)}
                  className={cn(
                    "group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm font-label text-label-lg uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    plan.highlighted
                      ? "btn-shine bg-primary text-on-primary hover:bg-on-primary-container"
                      : "btn-outline-anim border border-primary text-primary hover:bg-primary hover:text-on-primary"
                  )}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight
                    className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </article>
            ))}
          </div>

          <div className="flex items-start gap-3 p-5 rounded-sm bg-surface border border-outline-variant/50 font-body text-body-sm text-on-surface-variant">
            <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-on-surface font-semibold">
                Lưu ý về các hành trình ở xa:
              </strong>{" "}
              Thành viên đăng ký <strong className="text-on-surface">Gói Tháng</strong> hoặc{" "}
              <strong className="text-on-surface">Gói Năm</strong> sẽ{" "}
              <strong className="text-primary">không phải đóng thêm chi phí</strong> cho các
              hành trình ở xa ngoại tỉnh (đã bao gồm xe trung chuyển và xe chở xe đạp). Riêng{" "}
              <strong className="text-on-surface">Thành viên Theo buổi</strong> sẽ cần đóng
              thêm phụ phí vận chuyển tùy theo cự ly của từng chuyến.
            </p>
          </div>
        </div>
      </section>

      {/* DIRECT CONTACT & REGISTRATION FORM */}
      <section
        id="dang-ky"
        className="w-full px-6 md:px-10 py-16 md:py-24 border-t border-outline-variant/40 scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Channels */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-primary">
                KẾT NỐI TRỰC TIẾP
              </span>
              <h2 className="font-editorial text-editorial-md-mobile md:text-editorial-md text-on-surface text-balance">
                Gặp gỡ ban điều hành hoặc ghé điểm hẹn cuối tuần.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Nếu bạn cần tư vấn chọn xe, kiểm tra thể lực trước khi nhập đoàn hoặc đăng ký theo nhóm bạn bè, hãy nhắn trực tiếp qua Zalo hoặc điền thông tin bên cạnh.
              </p>
            </div>

            <dl className="flex flex-col divide-y divide-outline-variant/40 border-y border-outline-variant/40">
              <div className="py-4 flex items-start gap-4">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <dt className="font-label text-label-sm uppercase text-on-surface-variant">
                    ZALO / ĐIỆN THOẠI
                  </dt>
                  <dd className="font-headline text-title-md text-on-surface tabular-nums">
                    <a
                      href={CLUB_INFO.phoneHref}
                      className="hover:text-primary transition-colors"
                    >
                      {CLUB_INFO.phoneDisplay}
                    </a>
                  </dd>
                  <dd className="font-body text-body-sm text-on-surface-variant">
                    {CLUB_INFO.phoneHours}
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <dt className="font-label text-label-sm uppercase text-on-surface-variant">
                    EMAIL
                  </dt>
                  <dd className="font-headline text-title-md text-on-surface">
                    <a
                      href={CLUB_INFO.emailHref}
                      className="hover:text-primary transition-colors"
                    >
                      {CLUB_INFO.email}
                    </a>
                  </dd>
                  <dd className="font-body text-body-sm text-on-surface-variant">
                    {CLUB_INFO.emailNote}
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <dt className="font-label text-label-sm uppercase text-on-surface-variant">
                    ĐIỂM HẸN CHỦ NHẬT
                  </dt>
                  <dd className="font-headline text-title-md text-on-surface">
                    {CLUB_INFO.meetupPoint}
                  </dd>
                  <dd className="font-body text-body-sm text-on-surface-variant">
                    {CLUB_INFO.meetupNote}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant/60 rounded-sm p-6 sm:p-8 md:p-10">
            <div className="flex flex-col gap-2 mb-7">
              <span className="font-label text-label-sm uppercase text-primary">
                ĐĂNG KÝ THÀNH VIÊN
              </span>
              <h3 className="font-headline text-headline-md text-on-surface">
                Gửi thông tin để CLB liên hệ lại
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="font-label text-label-sm uppercase text-on-surface-variant"
                  >
                    Họ và tên
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Văn An"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant/80 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-phone"
                    className="font-label text-label-sm uppercase text-on-surface-variant"
                  >
                    Số điện thoại / Zalo
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0901 xxx xxx"
                    className="w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant/80 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                </div>
              </div>

              <CustomSelect
                label="Gói tham gia quan tâm"
                name="plan"
                options={PLAN_SELECT_OPTIONS}
                value={selectedPlan}
                onChange={setSelectedPlan}
              />

              <CustomSelect
                label="Dòng xe hiện tại"
                name="bike"
                options={BIKE_OPTIONS}
                value={selectedBike}
                onChange={setSelectedBike}
              />

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-note"
                  className="font-label text-label-sm uppercase text-on-surface-variant"
                >
                  Ghi chú hoặc câu hỏi
                </label>
                <textarea
                  id="contact-note"
                  rows={4}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Bạn muốn hỏi thêm về lịch đạp, tốc độ đoàn hoặc cách chuẩn bị xe?"
                  className="w-full px-3.5 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant/80 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-y"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-body-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3 rounded-sm"
                >
                  {errorMsg}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-3 p-4 rounded-sm bg-primary-container/50 border border-primary/25 text-body-sm text-on-primary-container"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Đã ghi nhận thông tin đăng ký của bạn. Ban điều hành CLB Đạp xe Thanh Bình sẽ nhắn tin qua Zalo trong vòng 24 giờ để xác nhận buổi tham gia.
                  </span>
                </div>
              )}

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="group btn-shine inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <span>GỬI THÔNG TIN ĐĂNG KÝ</span>
                  <ArrowRight
                    className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Không thu phí giữ chỗ trước khi xác nhận lịch.
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
