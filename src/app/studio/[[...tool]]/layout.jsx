export const metadata = {
  title: 'Sanity Studio',
  description: 'Admin dashboard for portfolio',
};

export default function StudioLayout({ children }) {
  return (
    <div className="absolute inset-0 z-50 bg-white m-0 p-0 overflow-hidden">
      {children}
    </div>
  );
}
