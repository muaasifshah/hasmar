import { json, type MetaFunction } from "@remix-run/node";
import PageHeader from "~/ui/PageHeader";
import TestimonialCard from "~/ui/TestimonialCard";
import CouplesvideoCard from "~/ui/CouplesvideoCard";
import AudienceFeaturesCard from "~/ui/AudienceFeaturesCard";
import ProcessCard from "~/ui/ProcessCard";

import { LoaderFunctionArgs } from "@remix-run/node";
import content from "~/db/content";
import Section from "~/ui/Section";
import SectionHeading from "~/ui/SectionHeading";
import { useLoaderData } from "@remix-run/react";

export const loader = async ({}: LoaderFunctionArgs) => {
  return json(content.couplespage);
};

export const meta: MetaFunction = () => {
  return [
    { title: "Individuals and Couples - HaSMaR Global" },
    {
      name: "description",
      content:
        "We offer tailored support and resources to help couples strengthen",
    },
    {
      name: "keywords",
      content:
        "Relationship Adviser, Relationship Adviser, Dealing with Conflict",
    },
  ];
};

export default function Audience() {
  const { pageheader, testimonial, couplesvideo, features, process, intro, table } =
    useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader pageheader={pageheader} />
      <Section>
        <p className="mx-auto max-w-3xl text-center text-lg leading-8 text-gray-900 dark:text-white">
          {intro}
        </p>
      </Section>
      <CouplesvideoCard couplesvideo={couplesvideo} />
      <AudienceFeaturesCard features={features} />
      <Section className="bg-blue-brand/10 dark:bg-gray-800">
        <SectionHeading title={table.title} />
        <div className="mx-auto max-w-4xl text-gray-900 dark:text-white">
          {table.paragraphs.map((paragraph: string) => (
            <p key={paragraph} className="mb-4 leading-8">
              {paragraph}
            </p>
          ))}
          <table className="mt-8 w-full overflow-hidden rounded-2xl bg-white text-left dark:bg-gray-900">
            <thead className="bg-blue-brand text-white">
              <tr>
                {table.columns.map((column: string) => (
                  <th key={column} scope="col" className="p-4">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row: { area: string; support: string }) => (
                <tr
                  key={row.area}
                  className="border-t border-blue-brand/20 align-top"
                >
                  <th scope="row" className="w-1/3 p-4">
                    {row.area}
                  </th>
                  <td className="p-4 leading-7">{row.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <ProcessCard process={process} />
      <TestimonialCard testimonial={testimonial} />
    </>
  );
}
