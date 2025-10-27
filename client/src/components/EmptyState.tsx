import emptyStateImage from "@assets/generated_images/Empty_state_doodle_illustration_bb142020.png";

interface EmptyStateProps {
  title: string;
  description: string;
  testId?: string;
}

export function EmptyState({ title, description, testId }: EmptyStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center py-12 px-6 text-center"
      data-testid={testId}
    >
      <img
        src={emptyStateImage}
        alt="No data"
        className="w-48 h-48 object-contain mb-6 opacity-80"
      />
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-sm">{description}</p>
    </div>
  );
}
