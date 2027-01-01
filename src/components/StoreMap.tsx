import {
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
} from '@vis.gl/react-google-maps';

interface StoreMapProps {
  position: { lat: number; lng: number };
  title: string;
}

export function StoreMap({ position, title }: StoreMapProps) {
  return (
    <div className="mt-8 h-[300px] w-full overflow-hidden border border-[#D8C9B8] bg-[#EFE9DF] sm:h-[340px]">
      <GoogleMap
        defaultCenter={position}
        center={position}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        mapTypeControl={false}
        streetViewControl={false}
        className="h-full w-full"
      >
        <AdvancedMarker position={position} title={title}>
          <Pin
            background="#29221F"
            borderColor="#C5A77D"
            glyphColor="#F7F3EC"
          />
        </AdvancedMarker>
      </GoogleMap>
    </div>
  );
}
