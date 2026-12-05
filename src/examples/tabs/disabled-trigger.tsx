import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/ui/tabs'

export default function TabsDisabledTrigger() {
  return (
    <Tabs defaultValue="itinerary" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
        <TabsTrigger value="bookings">Bookings</TabsTrigger>
        <TabsTrigger value="receipts" disabled>
          Receipts
        </TabsTrigger>
      </TabsList>
      <TabsContent value="itinerary">
        <p className="text-muted-foreground text-sm">
          Three days in Lisbon, one plan each morning.
        </p>
      </TabsContent>
      <TabsContent value="bookings">
        <p className="text-muted-foreground text-sm">Nothing is booked yet.</p>
      </TabsContent>
    </Tabs>
  )
}
