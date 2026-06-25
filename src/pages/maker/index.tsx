/**
 * Admin wrapper — guards maker pages to admin/maker role only.
 * Auth check is wired here once the auth service is ready.
 * Usage:
 * <Admin>
 *    <PageComponent />
 * </Admin>
 */
type ComponentProps = {
  children: JSX.Element;
};
export default function Admin({ children }: ComponentProps): JSX.Element {
  return <>{children}</>;
}
