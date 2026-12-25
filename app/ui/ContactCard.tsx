import { useEffect, useRef } from "react";
import { useFetcher } from "@remix-run/react";
import { IconName } from "public/icons/name";
import type { ContactResult } from "~/lib/contact.server";
import Icon from "./Icon/Icon";

interface FormField {
  type: "text" | "email" | "tel" | "textarea" | "submit";
  name: string;
  text: string;
  required?: boolean;
}

interface ContactProps {
  contact: {
    subtitle: string;
    title: string;
    stat: { icon: IconName; title: string; description: string }[];
    form: FormField[];
  };
}

const fieldClass =
  "w-full rounded-xl border border-blue-brand/30 px-5 py-3.5 text-sm text-gray-700 focus:border-blue-brand focus:outline-none focus:ring-1 focus:ring-blue-brand";

export default function ContactCard({ contact }: ContactProps) {
  const fetcher = useFetcher<ContactResult>();
  const formRef = useRef<HTMLFormElement>(null);
  const isSending = fetcher.state !== "idle";
  const result = fetcher.data;
  const fieldErrors = result && !result.ok ? (result.fieldErrors ?? {}) : {};

  // Clear the form only after the message has really been sent.
  useEffect(() => {
    if (fetcher.state === "idle" && fetcher.data?.ok) {
      formRef.current?.reset();
    }
  }, [fetcher.state, fetcher.data]);

  const inputs = contact.form.filter(
    (field) => field.type !== "textarea" && field.type !== "submit",
  );
  const textareas = contact.form.filter((field) => field.type === "textarea");
  const submit = contact.form.find((field) => field.type === "submit");

  const renderField = (field: FormField) => {
    const error = fieldErrors[field.name];
    const classes = `${fieldClass} ${error ? "border-red-500" : ""}`;
    const props = {
      id: field.name,
      name: field.name,
      placeholder: field.text,
      required: field.required,
      "aria-label": field.text.replace("*", ""),
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${field.name}-error` : undefined,
      className: classes,
    };
    return (
      <div key={field.name} className="w-full">
        {field.type === "textarea" ? (
          <textarea {...props} rows={4} className={`min-h-48 ${classes}`} />
        ) : (
          <input {...props} type={field.type} />
        )}
        {error && (
          <p id={`${field.name}-error`} className="text-red-500 text-sm">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <section className="relative z-0 overflow-hidden dark:bg-gray-900">
      <div className="container mx-auto space-y-14 px-4 py-14 lg:space-y-24 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <span className="mb-3 inline-block text-xl font-medium uppercase leading-[1.35] tracking-[0.03rem] text-blue-brand">
              {contact.subtitle}
            </span>
            <h3 className="mb-14 text-2xl font-bold capitalize text-gray-900 dark:text-white lg:text-[2.25rem]">
              {contact.title}
            </h3>
            <div className="space-y-8">
              {contact.stat.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center space-x-4 border-t-[1px] border-blue-brand/30 pt-8 text-gray-900 first:border-t-0 first:pt-0 dark:text-white"
                >
                  <div className="flex h-[3.75rem] w-[3.75rem] flex-shrink-0 items-center justify-center rounded-full bg-blue-brand/10 fill-blue-brand text-center">
                    <Icon
                      id={item.icon}
                      className="inline-block h-6 w-6"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-base">{item.title}</p>
                    <h4 className="text-xl font-semibold">
                      {item.description}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative" data-aos="fade-up" data-aos-delay="100">
            <fetcher.Form
              ref={formRef}
              method="post"
              className="flex flex-col gap-7"
            >
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
                {inputs.map(renderField)}
              </div>
              {textareas.map(renderField)}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              {submit && (
                <div>
                  <button
                    type="submit"
                    disabled={isSending}
                    className="relative box-border inline-flex h-12 items-center justify-center rounded-full bg-blue-brand px-6 py-3 pl-[1.625rem] pr-[3.7rem] text-base font-medium leading-none tracking-[0.04rem] text-white transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg hover:brightness-[1.08] focus:translate-y-[-2px] focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:ring-offset-2 focus:ring-offset-transparent focus:brightness-[1.08] active:brightness-[1] disabled:opacity-60 max-xs:pr-[3.45rem] max-xs:text-[14px] md:h-[3.25rem] xl:text-[1.125rem]"
                  >
                    {isSending ? "Sending..." : submit.text}
                    <Icon
                      id="arrow-long-right"
                      className="absolute right-0 m-[0.438rem] h-[2.5rem] w-[2.5rem] rounded-full bg-white bg-opacity-35 fill-white p-[0.6rem] max-xs:m-[.4rem] max-xs:h-[2.35rem] max-xs:w-[2.35rem]"
                    />
                  </button>
                </div>
              )}
              <p role="status" className="font-semibold">
                {!isSending && result?.ok && (
                  <span className="text-green-600">
                    Thank you. Your message has been sent.
                  </span>
                )}
                {!isSending && result && !result.ok && result.error && (
                  <span className="text-red-600">{result.error}</span>
                )}
              </p>
            </fetcher.Form>
          </div>
        </div>
      </div>
    </section>
  );
}
