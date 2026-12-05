import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/ui/tabs'

export default function TabsAutomaticActivation() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="sharing">Sharing</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p className="text-muted-foreground text-sm">
          Dates, destination, and travellers for Lisbon long weekend.
        </p>
      </TabsContent>
      <TabsContent value="activity">
        <p className="text-muted-foreground text-sm">
          Every change made to the itinerary.
        </p>
      </TabsContent>
      <TabsContent value="sharing">
        <p className="text-muted-foreground text-sm">
          Who can see and edit this trip.
        </p>
      </TabsContent>
    </Tabs>
  )
}
