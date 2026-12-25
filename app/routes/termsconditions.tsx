import { json, type MetaFunction } from "@remix-run/node";
import PageHeader from "~/ui/PageHeader";
import TypographyCard from "~/ui/TypographyCard";

import { LoaderFunctionArgs } from "@remix-run/node";
import content from "~/db/content";
import { useLoaderData } from "@remix-run/react";

export const loader = async ({}: LoaderFunctionArgs) => {
  return json(content.termsconditionspage);
};

export const meta: MetaFunction = () => {
  return [
    { title: "Terms and Conditions - HaSMaR Global" },
    {
      name: "description",
      content: "We assume you accept these terms and conditions.",
    },
    {
      name: "keywords",
      content:
        "Relationship Adviser, Relationship Adviser, Dealing with Conflict",
    },
  ];
};

export default function TermsConditions() {
  const { pageheader, content } = useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader pageheader={pageheader} />
      <TypographyCard content={content} />
    </>
  );
}
