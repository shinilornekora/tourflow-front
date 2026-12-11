export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <em className="error" role="alert">
      {message}
    </em>
  );
}
