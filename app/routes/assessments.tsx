import { json, type MetaFunction } from "@remix-run/node";
import PageHeader from "~/ui/PageHeader";
import AssessmentSection from "~/ui/AssessmentSection";

import { LoaderFunctionArgs } from "@remix-run/node";
import content from "~/db/content";
import { useLoaderData } from "@remix-run/react";

export const loader = async ({}: LoaderFunctionArgs) => {
  return json(content.assessments);
};

export const meta: MetaFunction = () => {
  return [
    { title: "Assessments - HaSMaR Global" },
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

export default function Assessments() {
  const { pageheader, assessments } = useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader pageheader={pageheader} />
      <AssessmentSection assessments={assessments} />
    </>
  );
}
