import { json, type MetaFunction } from "@remix-run/node";
import PageHeader from "~/ui/PageHeader";
import TestimonialCard from "~/ui/TestimonialCard";
import CouplesvideoCard from "~/ui/CouplesvideoCard";
import FeaturesCard from "~/ui/AudienceFeaturesCard";
import ProcessCard from "~/ui/ProcessCard";

import { LoaderFunctionArgs } from "@remix-run/node";
import content from "~/db/content";
import Section from "~/ui/Section";
import { useLoaderData } from "@remix-run/react";

export const loader = async ({}: LoaderFunctionArgs) => {
  return json(content.programs);
};

export const meta: MetaFunction = () => {
  return [
    { title: "Programs - HaSMaR Global" },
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
  const { pageheader, couplesvideo, intro } = useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader pageheader={pageheader} />
      <Section>
        <p className="mx-auto max-w-3xl text-center text-lg leading-8 text-gray-900 dark:text-white">
          {intro}
        </p>
      </Section>
      <CouplesvideoCard couplesvideo={couplesvideo} />
    </>
  );
}
