export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <main>
      <section>
        <div>{children}</div>
      </section>
    </main>
  );
}
