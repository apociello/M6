// Shared by the list and by every celebrity's page, including its not-found page
export default function CelebritiesLayout({ children }: LayoutProps<'/celebrities'>) {
  return <main>{children}</main>;
}
