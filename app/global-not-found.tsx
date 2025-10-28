import Link from "next/link";
import "./globals.css";

export default function GlobalNotFound() {
  return (
    <html>
      <head>
        <title>Global Not Found Page</title>
      </head>
      <body>
        <h1 className="text-2xl">This is a global not found page</h1>
        <p>
          Go back <Link href="/">home</Link>
        </p>
      </body>
    </html>
  );
}
