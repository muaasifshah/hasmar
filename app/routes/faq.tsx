import { json, type MetaFunction } from "@remix-run/node";
import PageHeader from "~/ui/PageHeader";
import FaqCard from "~/ui/FaqCard";

import { LoaderFunctionArgs } from "@remix-run/node";
import content from "~/db/content";
import { useLoaderData } from "@remix-run/react";

export const loader = async ({}: LoaderFunctionArgs) => {
  return json(content.faqpage);
};

export const meta: MetaFunction = () => {
  return [
    { title: "FAQ - HaSMaR Global" },
    {
      name: "description",
      content: "Questions On Your Mind?",
    },
    {
      name: "keywords",
      content:
        "Relationship Adviser, Relationship Adviser, Dealing with Conflict",
    },
  ];
};

export default function Faq() {
  const { pageheader, faq } = useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader pageheader={pageheader} />
      <FaqCard faq={faq} />
    </>
  );
}
