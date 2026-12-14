import React from 'react';

type SectionHeadingProps = {
  children: React.ReactNode;
  subtitle?: string;
};

export const HeadingText = ({ children, subtitle }: SectionHeadingProps) => {
  return (
    <div className="mb-10 border-b border-hairline pb-4">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
        {children}
      </h2>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-base text-muted">{subtitle}</p>
      )}
    </div>
  );
};
