import { json, type MetaFunction } from "@remix-run/node";
import AboutCard from "~/ui/AboutCard";
import PageHeader from "~/ui/PageHeader";
import ExperienceCard from "../ui/ExperienceCard";
import FunfactsCard from "../ui/FunfactsCard";
import TestimonialCard from "~/ui/TestimonialCard";

import { LoaderFunctionArgs } from "@remix-run/node";
import content from "~/db/content";
import Section from "~/ui/Section";
import SectionHeading from "~/ui/SectionHeading";
import Strengths from "~/ui/Strengths";
import { useLoaderData } from "@remix-run/react";
import TeamSection from "~/ui/TeamSection";
import OurCoreValues from "~/ui/OurCoreValues";

export const loader = async ({}: LoaderFunctionArgs) => {
  return json(content.aboutpage);
};

export const meta: MetaFunction = () => {
  return [
    { title: "About - HaSMaR Global" },
    { name: "description", content: "Welcome to HaSMaR Global" },
    {
      name: "keywords",
      content:
        "Relationship Adviser, Relationship Adviser, Dealing with Conflict",
    },
  ];
};

export default function About() {
  const {
    pageheader,
    about,
    experience,
    corevalues,
    team,
    funfacts,
    testimonial,
    strengths,
    mission,
    vision,
    motto,
  } = useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader pageheader={pageheader} />
      <AboutCard about={about} path="" />
      <Strengths strengths={strengths} />
      <Section>
        <div className="grid grid-cols-1 gap-12 text-gray-900 dark:text-white lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold">{mission.title}</h2>
            <p className="mb-4 text-lg font-semibold leading-8">
              {mission.statement}
            </p>
            <ul className="list-disc space-y-3 ps-5 leading-8">
              {mission.points.map((point: string) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-3xl font-bold">{vision.title}</h2>
            <p className="text-lg font-semibold leading-8">{vision.statement}</p>
          </div>
        </div>
      </Section>
      <OurCoreValues coreValues={corevalues} />
      <Section>
        <SectionHeading
          subtitle={motto.label}
          title={motto.title}
          description={motto.text}
        />
      </Section>
      <ExperienceCard experience={experience} />
      <FunfactsCard funfacts={funfacts} />
      <TeamSection team={team} />
      <TestimonialCard testimonial={testimonial} />
    </>
  );
}
