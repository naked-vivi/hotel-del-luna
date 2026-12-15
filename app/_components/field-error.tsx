function FieldError({ errors }: FieldErrorProps) {
  if (!errors?.length) return null;
  return <p className="text-xs text-destructive">{errors[0]}</p>;
}

export default FieldError;
