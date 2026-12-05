import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/ui/tabs'

export default function TabsDemo() {
  return (
    <Tabs defaultValue="itinerary" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
        <TabsTrigger value="places">Places</TabsTrigger>
        <TabsTrigger value="travellers">Travellers</TabsTrigger>
      </TabsList>
      <TabsContent value="itinerary">
        <p className="text-muted-foreground text-sm">
          Three days in Lisbon, one plan each morning.
        </p>
      </TabsContent>
      <TabsContent value="places">
        <p className="text-muted-foreground text-sm">
          Alfama, Belém, and Time Out Market.
        </p>
      </TabsContent>
      <TabsContent value="travellers">
        <p className="text-muted-foreground text-sm">
          Brian Nguyen is the only traveller so far.
        </p>
      </TabsContent>
    </Tabs>
  )
}
