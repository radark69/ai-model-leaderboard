import { getCategoryStats } from "@/lib/models"
import HomeCards from "@/components/HomeCards"

export default function Home() {
  const stats = getCategoryStats()
  return <HomeCards stats={stats} />
}
