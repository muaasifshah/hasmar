interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {subtitle && (
        <span className="mb-3 inline-block text-xl font-medium uppercase leading-[1.35] tracking-[0.03rem] text-blue-brand">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white lg:text-[2.625rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-8 text-gray-900 dark:text-white">
          {description}
        </p>
      )}
    </div>
  );
}
