import { getModels } from "@/lib/models"
import LeaderboardTable from "@/components/LeaderboardTable"

export default function Home() {
  const models = getModels()
  return <LeaderboardTable models={models} />
}
