import Icon from "./Icon/Icon";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

interface StrengthsProps {
  strengths: {
    subtitle: string;
    title: string;
    description: string;
    items: { title: string; description: string }[];
  };
}

export default function Strengths({ strengths }: StrengthsProps) {
  return (
    <Section className="bg-blue-brand/10 dark:bg-gray-800">
      <SectionHeading
        subtitle={strengths.subtitle}
        title={strengths.title}
        description={strengths.description}
      />
      <ul className="flex flex-wrap justify-center gap-8">
        {strengths.items.map((item) => (
          <li
            key={item.title}
            className="w-full rounded-2xl bg-white p-7 dark:bg-gray-900 md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)]"
            data-aos="fade-up"
          >
            <Icon
              id="check-circle"
              className="mb-4 h-10 w-10 fill-blue-brand"
              aria-hidden="true"
            />
            <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
              {item.title}
            </h3>
            <p className="leading-7 text-gray-900 dark:text-white">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
