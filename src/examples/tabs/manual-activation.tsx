import {
  Tabs,
  TabsActivationMode,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/registry/ui/tabs'

export default function TabsManualActivation() {
  return (
    <Tabs
      defaultValue="overview"
      activationMode={TabsActivationMode.Manual}
      className="w-full max-w-sm"
    >
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="map">Map</TabsTrigger>
        <TabsTrigger value="photos">Photos</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p className="text-muted-foreground text-sm">
          Dates, destination, and travellers for Lisbon long weekend.
        </p>
      </TabsContent>
      <TabsContent value="map">
        <p className="text-muted-foreground text-sm">
          An interactive map that loads when you open it.
        </p>
      </TabsContent>
      <TabsContent value="photos">
        <p className="text-muted-foreground text-sm">
          A gallery of photos from past visits.
        </p>
      </TabsContent>
    </Tabs>
  )
}
