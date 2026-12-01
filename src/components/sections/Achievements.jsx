"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Achievements() {
  const [selectedCert, setSelectedCert] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const openCertificate = (item) => {
    setSelectedCert(item);
    dialogRef.current?.showModal();
  };

  return (
    <section
      id="achievements"
      className="relative py-20 sm:py-28 border-t border-[rgba(239,233,222,0.09)] px-5 sm:px-8 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 reveal-block">
          <SectionHeading
            index="04"
            label="Credentials & Honors"
            title="Achievements & Certifications"
          />
          <p className="text-sm leading-relaxed text-[#9e978e] max-w-xs">
            Anthropic AI Fluency, hackathon honors, and national AI programs.
          </p>
        </div>

        <ol className="relative border-l border-[rgba(239,233,222,0.12)] ml-2 sm:ml-4 space-y-8">
          {ACHIEVEMENTS.map((item) => (
            <li
              key={`${item.index}-${item.title}`}
              className="achievement-item relative pl-8 sm:pl-12 group"
            >
              <span
                className="absolute -left-[4.5px] top-2 w-2 h-2 rounded-full bg-[#121110] border border-[#9e978e] group-hover:bg-[#d4a373] group-hover:border-[#d4a373] transition-colors duration-200"
                aria-hidden="true"
              />

              <div className="border-b border-[rgba(239,233,222,0.09)] pb-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
                <div className="md:col-span-5">
                  <span className="font-mono text-xs text-[#9e978e] block mb-2 tabular-nums">
                    {item.index} / {item.group}
                  </span>
                  <h3 className="font-sans font-medium text-xl sm:text-2xl tracking-[-0.02em] text-[#efe9de]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#9e978e] mt-1.5">
                    {item.organization}
                  </p>
                </div>

                <div className="md:col-span-5 space-y-3">
                  {item.description && (
                    <p className="text-sm sm:text-base leading-relaxed text-[#9e978e]">
                      {item.description}
                    </p>
                  )}
                  {item.certificateSrc && (
                    <button
                      type="button"
                      onClick={() => openCertificate(item)}
                      className="inline-flex items-center gap-3 group/btn rounded-lg border border-[rgba(239,233,222,0.12)] bg-[#181715] p-2 pr-3.5 hover:border-[rgba(239,233,222,0.28)] transition-colors duration-200"
                    >
                      <span className="relative w-11 h-7 overflow-hidden rounded border border-[rgba(239,233,222,0.1)] bg-[#121110] shrink-0">
                        <Image
                          src={item.certificateSrc}
                          alt={`${item.title} certificate thumbnail`}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#efe9de] group-hover/btn:text-[#d4a373] transition-colors duration-200">
                        View certificate
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </span>
                    </button>
                  )}
                </div>

                <div className="md:col-span-2 flex md:justify-end">
                  <span className="font-mono text-xs text-[#9e978e] tabular-nums">
                    {item.year}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="certificate-dialog-title"
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = "";
          setSelectedCert(null);
        }}
        className="w-[min(92vw,900px)] max-h-[90vh] rounded-xl bg-[#121110] text-[#efe9de] border border-[rgba(239,233,222,0.18)] p-0 m-auto"
      >
        {selectedCert && (
          <div className="flex flex-col max-h-[90vh]">
            <div className="flex items-start justify-between gap-4 p-4 sm:p-5 border-b border-[rgba(239,233,222,0.1)]">
              <div>
                <p className="font-mono text-xs text-[#9e978e] mb-1 tabular-nums">
                  {selectedCert.organization} · {selectedCert.year}
                </p>
                <h1
                  id="certificate-dialog-title"
                  className="font-sans font-medium text-lg sm:text-xl text-[#efe9de]"
                >
                  {selectedCert.title}
                </h1>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  aria-label="Close certificate preview"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#efe9de] rounded-lg border border-[rgba(239,233,222,0.16)] px-3 py-1.5 hover:bg-[#efe9de] hover:text-[#121110] transition-colors duration-200"
                >
                  Close <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </form>
            </div>

            <div className="relative w-full overflow-auto p-4 sm:p-6 bg-[#181715] flex items-center justify-center">
              <Image
                src={selectedCert.certificateSrc}
                alt={`${selectedCert.title} certificate`}
                width={1200}
                height={850}
                className="w-full h-auto max-h-[72vh] object-contain rounded-lg"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
