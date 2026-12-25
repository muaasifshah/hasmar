import { json, type MetaFunction } from "@remix-run/node";
import PageHeader from "~/ui/PageHeader";
import VideobannerCard from "~/ui/VideobannerCard";
import PerksCard from "~/ui/PerksCard";
import AboutCard from "~/ui/AboutCard";
import EasystepCard from "~/ui/EasystepCard";

import { LoaderFunctionArgs } from "@remix-run/node";
import content from "~/db/content";
import Section from "~/ui/Section";
import { useLoaderData, useLocation } from "@remix-run/react";

export const loader = async ({}: LoaderFunctionArgs) => {
  return json(content.facilitatorspage);
};

export const meta: MetaFunction = () => {
  return [
    { title: "Facilitators - HaSMaR Global" },
    {
      name: "description",
      content: "Our team of dedicated facilitators is committed to guiding",
    },
    {
      name: "keywords",
      content:
        "Relationship Adviser, Relationship Adviser, Dealing with Conflict",
    },
  ];
};

export default function Facilitators() {
  const { pathname } = useLocation();

  const { pageheader, videobanner, perks, about, easystep, text } =
    useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader pageheader={pageheader} />
      <Section>
        <p className="mx-auto max-w-3xl text-center text-xl font-semibold leading-9 text-gray-900 dark:text-white">
          {text}
        </p>
      </Section>
      <VideobannerCard videobanner={videobanner} />
      <PerksCard perks={perks} />
      <AboutCard about={about} path={pathname} />
      <EasystepCard easystep={easystep} />
    </>
  );
}
