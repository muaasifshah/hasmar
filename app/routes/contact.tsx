import {
  json,
  type ActionFunctionArgs,
  type MetaFunction,
} from "@remix-run/node";
import PageHeader from "~/ui/PageHeader";
import ContactCard from "~/ui/ContactCard";
import SponsorCard from "~/ui/SponsorCard";

import { LoaderFunctionArgs } from "@remix-run/node";
import content from "~/db/content";
import { useLoaderData } from "@remix-run/react";
import { sendContactMessage } from "~/lib/contact.server";

export const loader = async ({}: LoaderFunctionArgs) => {
  return json(content.contactpage);
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const { result, status } = await sendContactMessage(await request.formData());
  return json(result, { status });
};

export const meta: MetaFunction = () => {
  return [
    { title: "Contact Us - HaSMaR Global" },
    {
      name: "description",
      content: "Connect with HaSMaR Global",
    },
    {
      name: "keywords",
      content:
        "Relationship Adviser, Relationship Adviser, Dealing with Conflict",
    },
  ];
};

export default function Contact() {
  const { pageheader, contact, sponsor } = useLoaderData<typeof loader>();
  return (
    <>
      <PageHeader pageheader={pageheader} />
      <ContactCard contact={contact} />
      <SponsorCard sponsor={sponsor} />
    </>
  );
}
