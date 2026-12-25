import { LinkButton } from "./Form/Button";

interface Offering {
  id: string;
  image: string;
  alt?: string;
  title?: string;
  audience?: string;
  description: string;
}

/** Card grid used for the featured list on Home and on the Assessments page. */
export function OfferingCards({
  items,
  action,
  columns = 3,
}: {
  items: Offering[];
  columns?: 2 | 3;
  action?: { label: string; link: string };
}) {
  return (
    <ul className="flex flex-wrap justify-center gap-8">
      {items.map((item) => (
        <li
          key={item.id}
          className={`flex w-full flex-col overflow-hidden rounded-3xl bg-blue-brand/10 md:w-[calc(50%-1rem)] ${columns === 3 ? "lg:w-[calc(33.333%-1.334rem)]" : ""}`}
          data-aos="fade-up"
        >
          <img
            src={item.image}
            alt={item.alt ?? item.title}
            width={1200}
            height={800}
            loading="lazy"
            className="aspect-[3/2] w-full object-cover"
          />
          <div className="flex grow flex-col p-6 text-gray-900 dark:text-white">
            {item.title && <h3 className="text-xl font-bold">{item.title}</h3>}
            {item.audience && (
              <p className="mb-3 mt-1 font-medium text-blue-brand">
                {item.audience}
              </p>
            )}
            <p className="grow leading-7">{item.description}</p>
            {action && (
              <div className="mt-6">
                <LinkButton to={action.link} variant="primary">
                  {action.label}
                </LinkButton>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
