import { Button, Spinner } from "flowbite-react";

export default function OwnButton({ children, isLoading, disabled, ...props }) {
  return (
    <>
      <Button type="submit" disabled={disabled || isLoading} {...props}>
        {isLoading && (
          <Spinner
            size="sm"
            aria-label="Info spinner example"
            className="me-3"
            light
          />
        )}
        {children}
      </Button>
    </>
  );
}
