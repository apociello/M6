export default function Button(props: React.ComponentProps<'button'>) {
  return (
    <button
      {...props}
      className="min-h-11 cursor-pointer rounded-xs bg-link px-5 text-sm font-bold text-white hover:bg-link-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link disabled:cursor-default disabled:opacity-50"
    />
  );
}
