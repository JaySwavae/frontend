
'use client';

import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function UkHeatmap({ data }: { data: any[] }) {
    return (
        <div className="h-[400px] w-full rounded-xl overflow-hidden z-0">
            <MapContainer
                center={[54.5, -4]}
                zoom={6}
                style={{ height: '100%', width: '100%', background: '#f8fafc' }}
                scrollWheelZoom={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />
                {data.map((point, idx) => (
                    <CircleMarker
                        key={idx}
                        center={[point.lat, point.lon]}
                        pathOptions={{ color: '#3b82f6', fillColor: '#60a5fa', fillOpacity: 0.6 }}
                        radius={8}
                        stroke={false}
                    >
                        <Popup>
                            <div className="font-sans text-xs">
                                <b>{point.city}</b>
                            </div>
                        </Popup>
                    </CircleMarker>
                ))}
            </MapContainer>
        </div>
    );
}
