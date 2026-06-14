import {useEffect, useRef, useState} from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css';
import './location.scss'

type Coords = [number, number]

interface Place {
    id: string
    name: string
    distance: string
    duration: string
    routeFrom: string
    img: string
}

interface Route {
    id: string
    label: string
    start: Coords
    end: Coords
}


const ACCESS_TOKEN = import.meta.env.PUBLIC_MAPBOX_TOKEN as string

const CAP_ROCAT_COORDS: Coords = [2.72537, 39.47546]
const AIRPORT_COORDS: Coords   = [2.73045, 39.54762]
const PORT_COORDS: Coords      = [2.63861, 39.56254]
const PALMA_COORDS: Coords     = [2.6502,  39.5696]

const PLACES: Place[] = [
    { id: 'airport', name: 'Palma Airport',     distance: '21 km', duration: '25 min drive', routeFrom: 'airport-from', img: '/images/airport1.webp' },
    { id: 'port',    name: 'Palma Port',         distance: '23 km', duration: '28 min drive', routeFrom: 'port-from',    img: '/images/portmallorca.webp' },
    { id: 'palma',   name: 'Palma de Mallorca',  distance: '26 km', duration: '32 min drive', routeFrom: 'palma-from',   img: '/images/city-mallorca.webp' },
]

const ROUTES: Route[] = [
    { id: 'airport-to',   label: 'Airport → Fortress', start: AIRPORT_COORDS,   end: CAP_ROCAT_COORDS },
    { id: 'airport-from', label: 'Fortress → Airport', start: CAP_ROCAT_COORDS, end: AIRPORT_COORDS   },
    { id: 'port-to',      label: 'Port → Fortress',    start: PORT_COORDS,      end: CAP_ROCAT_COORDS },
    { id: 'port-from',    label: 'Fortress → Port',    start: CAP_ROCAT_COORDS, end: PORT_COORDS      },
    { id: 'palma-to',     label: 'Palma → Fortress',   start: PALMA_COORDS,     end: CAP_ROCAT_COORDS },
    { id: 'palma-from',   label: 'Fortress → Palma',   start: CAP_ROCAT_COORDS, end: PALMA_COORDS     },
]

const MARKER_COORDS: Coords[] = [CAP_ROCAT_COORDS, AIRPORT_COORDS, PORT_COORDS, PALMA_COORDS]

function Location() {

    const mapRef = useRef<mapboxgl.Map | null>(null)
    const mapContainerRef = useRef<HTMLDivElement>(null)

    const routesRef = useRef<Record<string, Coords[]>>({})
    const rafRef = useRef<number>(0)

    const [activePlace, setActivePlace] = useState<string | null>("airport")
    const [mapReady, setMapReady] = useState<boolean>(false)

    async function fetchRoute(start: Coords, end: Coords): Promise<Coords[]> {
        const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${start[0]},${start[1]};${end[0]},${end[1]}?geometries=geojson&access_token=${ACCESS_TOKEN}`;
        const response = await fetch(url);
        const data = await response.json();
        return data.routes[0].geometry.coordinates as Coords[]
    }

    function animateRoute(id: string): void {
        const coords = routesRef.current[id]
        if (!coords?.length) return

        const map = mapRef.current
        if (!map) return

        const bounds = coords.reduce(
            (b, coord) => b.extend(coord as mapboxgl.LngLatLike),
            new mapboxgl.LngLatBounds(coords[0], coords[0])
        )

        map.fitBounds(bounds, { padding: 80, duration: 1200 })

        cancelAnimationFrame(rafRef.current)

        let step = 0

        function animate(): void {
            step += 1

            const source = map!.getSource('active-route') as mapboxgl.GeoJSONSource | undefined
            if (!source) return

            source.setData({
                type: 'Feature',
                geometry: { type: 'LineString', coordinates: coords.slice(0, step) },
                properties: {},
            })

            if (step < coords.length) {
                rafRef.current = requestAnimationFrame(animate)
            }
        }

        rafRef.current = requestAnimationFrame(animate)
    }

    function handlePlaceClick(place: Place): void {
        setActivePlace(place.id)
        if (mapReady) {
            animateRoute(place.routeFrom)
        }
    }

    function createCustomMarker(): HTMLDivElement {
        const el = document.createElement('div')
        el.className = 'custom-marker'
        el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
            <path d="M0 0h24v24H0z" fill="none" />
            <g fill="none" stroke="#b5afaa" stroke-linejoin="round">
                <path stroke-width="2.25" d="M12 11h.01v.01H12z" />
                <path stroke-width="1.5" d="m12 22l5.5-5.5a7.778 7.778 0 1 0-11 0z" />
            </g>
        </svg>`
        return el
    }

    useEffect(() => {
        if (!mapContainerRef.current) return

        mapboxgl.accessToken = ACCESS_TOKEN

        mapRef.current = new mapboxgl.Map({
            container: mapContainerRef.current,
            style: 'mapbox://styles/mapbox/dark-v11',
            center: CAP_ROCAT_COORDS,
            zoom: 10,
        })

        mapRef.current.on('load', async () => {
            const map = mapRef.current
            if (!map) return

            map.setFog({
                color: 'rgb(10, 8, 6)',
                'high-color': 'rgb(20, 16, 12)',
                'horizon-blend': 0.1,
                'space-color': 'rgb(5, 4, 3)',
                'star-intensity': 0.3,
            })

            for (const route of ROUTES) {
                routesRef.current[route.id] = await fetchRoute(route.start, route.end)
            }

            setMapReady(true)

            map.addSource('active-route', {
                type: 'geojson',
                data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [] }, properties: {} },
            })

            map.addLayer({
                id: 'active-route-casing',
                type: 'line',
                source: 'active-route',
                paint: {
                    'line-color': '#3a2c1e',
                    'line-width': ['interpolate', ['linear'], ['zoom'], 10, 6, 15, 14],
                    'line-opacity': 0.9,
                },
            })

            map.addLayer({
                id: 'active-route-line',
                type: 'line',
                source: 'active-route',
                paint: {
                    'line-color': '#856547',
                    'line-width': ['interpolate', ['linear'], ['zoom'], 10, 3, 15, 8],
                },
            })

            animateRoute('airport-from')

            MARKER_COORDS.forEach((coords) => {
                new mapboxgl.Marker({ element: createCustomMarker() })
                    .setLngLat(coords)
                    .addTo(map)
            })

            map.addSource('fortress-label', {
                type: 'geojson',
                data: {
                    type: 'Feature',
                    geometry: { type: 'Point', coordinates: CAP_ROCAT_COORDS },
                    properties: { name: 'The Fortress' },
                },
            })

            map.addLayer({
                id: 'fortress-label-layer',
                type: 'symbol',
                source: 'fortress-label',
                layout: {
                    'text-field': ['get', 'name'],
                    'text-size': 13,
                    'text-offset': [0, 1.5],
                },
                paint: {
                    'text-color': '#e8dfd0',
                },
            })
        })

        return () => {
            cancelAnimationFrame(rafRef.current)
            mapRef.current?.remove()
            mapRef.current = null
        }
    }, [])

    return (
        <section className="location section container">
            <div className="location__map" ref={mapContainerRef} />

            <div className="location__sidebar">
                <div className="location__header">
                    <span className="location__eyebrow">The Location</span>
                    <h2 className="location__title">Effortlessly Connected</h2>
                </div>

                <ul className="location__places">
                    {PLACES.map((place) => (
                        <li
                            key={place.id}
                            className={`location__place${activePlace === place.id ? ' location__place--active' : ''}`}
                            onClick={() => handlePlaceClick(place)}
                        >
                            <div className="location__place-content">
                                <div
                                    className="location__place-thumbnail"
                                    style={{ backgroundImage: `url(${place.img})` }}
                                />
                                <div className="location__place-info">
                                    <span className="location__place-name">{place.name}</span>
                                    <div className="location__place-meta">
                                        <span className="location__place-distance">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C14.3869 2 16.6761 2.94821 18.364 4.63604C20.0518 6.32387 21 8.61305 21 11C21 14.074 19.324 16.59 17.558 18.395C16.6757 19.2871 15.7129 20.0958 14.682 20.811L14.256 21.101L14.056 21.234L13.679 21.474L13.343 21.679L12.927 21.921C12.6446 22.0822 12.3251 22.1669 12 22.1669C11.6749 22.1669 11.3554 22.0822 11.073 21.921L10.657 21.679L10.137 21.359L9.945 21.234L9.535 20.961C8.42283 20.2085 7.3869 19.3491 6.442 18.395C4.676 16.589 3 14.074 3 11C3 8.61305 3.94821 6.32387 5.63604 4.63604C7.32387 2.94821 9.61305 2 12 2ZM12 4C10.1435 4 8.36301 4.7375 7.05025 6.05025C5.7375 7.36301 5 9.14348 5 11C5 13.322 6.272 15.36 7.871 16.996C8.55853 17.692 9.30166 18.3308 10.093 18.906L10.551 19.232C10.699 19.3353 10.8413 19.4313 10.978 19.52L11.368 19.77L11.711 19.979L12 20.148L12.455 19.879L12.822 19.649C13.0173 19.525 13.2263 19.386 13.449 19.232L13.907 18.906C14.6983 18.3308 15.4415 17.692 16.129 16.996C17.728 15.361 19 13.322 19 11C19 9.14348 18.2625 7.36301 16.9497 6.05025C15.637 4.7375 13.8565 4 12 4ZM12 7C13.0609 7 14.0783 7.42143 14.8284 8.17157C15.5786 8.92172 16 9.93913 16 11C16 12.0609 15.5786 13.0783 14.8284 13.8284C14.0783 14.5786 13.0609 15 12 15C10.9391 15 9.92172 14.5786 9.17157 13.8284C8.42143 13.0783 8 12.0609 8 11C8 9.93913 8.42143 8.92172 9.17157 8.17157C9.92172 7.42143 10.9391 7 12 7ZM12 9C11.4696 9 10.9609 9.21071 10.5858 9.58579C10.2107 9.96086 10 10.4696 10 11C10 11.5304 10.2107 12.0391 10.5858 12.4142C10.9609 12.7893 11.4696 13 12 13C12.5304 13 13.0391 12.7893 13.4142 12.4142C13.7893 12.0391 14 11.5304 14 11C14 10.4696 13.7893 9.96086 13.4142 9.58579C13.0391 9.21071 12.5304 9 12 9Z" fill="#757575"/>
                                            </svg>

                                            {place.distance}
                                        </span>
                                        <span className="location__place-duration">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M12 3.66992C17.523 3.66992 22 8.14692 22 13.6699C22 19.1929 17.523 23.6699 12 23.6699C6.477 23.6699 2 19.1929 2 13.6699C2 8.14692 6.477 3.66992 12 3.66992ZM12 5.66992C9.87827 5.66992 7.84344 6.51278 6.34315 8.01307C4.84285 9.51336 4 11.5482 4 13.6699C4 15.7917 4.84285 17.8265 6.34315 19.3268C7.84344 20.8271 9.87827 21.6699 12 21.6699C14.1217 21.6699 16.1566 20.8271 17.6569 19.3268C19.1571 17.8265 20 15.7917 20 13.6699C20 11.5482 19.1571 9.51336 17.6569 8.01307C16.1566 6.51278 14.1217 5.66992 12 5.66992ZM12 7.66992C12.2449 7.66995 12.4813 7.75988 12.6644 7.92264C12.8474 8.0854 12.9643 8.30967 12.993 8.55292L13 8.66992V13.2559L15.707 15.9629C15.8863 16.1429 15.9905 16.3844 15.9982 16.6383C16.006 16.8923 15.9168 17.1396 15.7488 17.3302C15.5807 17.5208 15.3464 17.6402 15.0935 17.6643C14.8406 17.6884 14.588 17.6153 14.387 17.4599L14.293 17.3769L11.293 14.3769C11.1376 14.2214 11.0378 14.0189 11.009 13.8009L11 13.6699V8.66992C11 8.40471 11.1054 8.15035 11.2929 7.96282C11.4804 7.77528 11.7348 7.66992 12 7.66992Z" fill="#757575"/>
                                            </svg>

                                            {place.duration}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="location__place-btn">
                                <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M14.1666 24.0833L21.25 17L14.1666 9.91665" stroke="#B5AFAA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Location