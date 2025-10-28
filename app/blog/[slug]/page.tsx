import Link from "next/link";
import { notFound } from "next/navigation";

export default async function BlogPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const { slug } = params;

  if (slug !== "article") notFound();

  return (
    <div className="p-4">
      <h1 className="text-2xl">This is an article page</h1>
      <p>
        go back <Link href="/">home</Link>
      </p>
    </div>
  );
}
