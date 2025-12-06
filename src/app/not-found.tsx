import Link from "next/link";
import { LINKS } from "../config/site.config";

function NotFound() {
  return (
    <div className="flex flex-col items-center pt-70 absolute left-0 top-0 h-screen w-screen bg-(--light-color)">
      <p className="text-6xl mb-2.5">404</p>
      <p className="text-xl">Page not found</p>
      <Link href={LINKS.HOME}>←Back to home</Link>
    </div>
  );
}

export default NotFound;
