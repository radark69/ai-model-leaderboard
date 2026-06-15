import { getModels } from "@/lib/models"
import GoRedirect from "@/components/GoRedirect"

export function generateStaticParams() {
  return getModels().map((m) => ({ slug: m.slug }))
}

export default async function GoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <GoRedirect slug={slug} />
}
