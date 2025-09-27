import { getData } from "../../lib/api";

export const dynamic = "force-static";

export default async function SSGPage() {
  const data = await getData();

  return (
    <div>
      <h1>Static Site Generation (SSG)</h1>
      <p>
        <strong>Title:</strong> {data.title}
      </p>
      <p>
        <strong>Body:</strong> {data.body}
      </p>
    </div>
  );
}
