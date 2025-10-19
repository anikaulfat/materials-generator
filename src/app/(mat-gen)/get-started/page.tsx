import GetStarted from "@/components/GetStarted/GetStarted";
import { redirect } from "next/navigation";
import qs from "query-string";

// ?audience=all&language=all&material=all&step=set_language&topic=all

type Props = {
  searchParams: Promise<{
    audience: string;
    language: string;
    material: string;
    step: string;
    topic: string;
  }>;
};

export default async function GetStartedPage({ searchParams }: Props) {
  const { step, audience, language, material, topic } = await searchParams;

  if (!step || !audience || !language || !material || !topic) {
    return redirect(
      qs.stringifyUrl({
        url: "/get-started",
        query: {
          step: step || "set_language",
          topic: topic || "all",
          audience: audience || "all",
          material: material || "all",
          language: language || "all",
        },
      })
    );
  }

  return <GetStarted />;
}
