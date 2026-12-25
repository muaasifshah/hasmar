import { json, type MetaFunction } from "@remix-run/node";
import HeroCard from "../ui/HeroCard";
import AboutCard from "../ui/AboutCard";
import ProductCard from "~/ui/ProductCard";
import TestimonialCard from "~/ui/TestimonialCard";
import FacilityCard from "~/ui/FacilityCard";
import SponsorCard from "~/ui/SponsorCard";

import { LoaderFunctionArgs } from "@remix-run/node";
import content from "~/db/content";
import Section from "~/ui/Section";
import SectionHeading from "~/ui/SectionHeading";
import Strengths from "~/ui/Strengths";
import { OfferingCards } from "~/ui/Offerings";
import { useLoaderData } from "@remix-run/react";

export const loader = async ({}: LoaderFunctionArgs) => {
  return json(content.homepage);
};

export const meta: MetaFunction = () => {
  return [
    { title: "HaSMaR Global" },
    { name: "description", content: "Welcome to HaSMaR Global" },
    {
      name: "keywords",
      content:
        "Relationship Adviser, Relationship Adviser, Dealing with Conflict",
    },
  ];
};

export default function Index() {
  const { hero, about, product, testimonial, facility, sponsor, strengths, featured } =
    useLoaderData<typeof loader>();
  return (
    <>
      <HeroCard hero={hero} />
      <AboutCard about={about} />
      <Strengths strengths={strengths} />
      <Section>
        <SectionHeading
          title={featured.title}
          description={featured.description}
        />
        <OfferingCards items={featured.items} />
      </Section>
      <ProductCard product={product} />
      <TestimonialCard testimonial={testimonial} />
      <FacilityCard facility={facility} />
      <SponsorCard sponsor={sponsor} />
    </>
  );
}
