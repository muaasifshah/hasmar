import { json, type MetaFunction } from "@remix-run/node";
import QuizCard from "~/ui/QuizCard";
import PageHeader from "~/ui/PageHeader";

import { LoaderFunctionArgs } from "@remix-run/node";
import content from "~/db/content";
import { useLoaderData } from "@remix-run/react";

export const loader = async ({}: LoaderFunctionArgs) => {
  return json(content.quiz);
};

export const meta: MetaFunction = () => {
  return [
    { title: "Free HaSMaR Relationship Quiz - HaSMaR Global" },
    {
      name: "description",
      content: "Your relationship dynamics with our complimentary",
    },
    {
      name: "keywords",
      content:
        "Relationship Adviser, Relationship Adviser, Dealing with Conflict",
    },
  ];
};

export default function Quiz() {
  const { pageheader, sections } = useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader pageheader={pageheader} />
      <QuizCard sections={sections} />
    </>
  );
}
