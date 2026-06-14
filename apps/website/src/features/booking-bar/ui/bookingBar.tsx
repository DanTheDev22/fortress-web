import React from 'react';
import GuestModal from '../../Guests-modal/ui/GuestModal.jsx';
import SuiteSelectModal from '../../SuiteSelectModal/ui/SuiteSelectModal.js';
import { MyDatePicker } from '../../DayPicker/ui/DayPicker.jsx';
import './booking-bar.scss';
import type { DateRange } from 'react-day-picker';

type Suite = { name: string; [key: string]: unknown };

type ActivePanel = 'room' | 'checkin' | 'checkout' | 'guests' | null;


const ChevronIcon: React.FC = () => (
    <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <path
            d="M7 10L12 15L17 10"
            stroke="#B5AFAA"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

interface BookingSectionProps {
    label: string;
    value: string;
    panelId: ActivePanel;
    activePanel: ActivePanel;
    onToggle: (id: ActivePanel) => void;
    children: React.ReactNode;
    panelClassName?: string;
}

const BookingSection: React.FC<BookingSectionProps> = ({
                                                           label,
                                                           value,
                                                           panelId,
                                                           activePanel,
                                                           onToggle,
                                                           children,
                                                           panelClassName = '',
                                                       }) => (
    <div className="booking__section">
        <button
            className="booking__trigger"
            onClick={() => onToggle(panelId)}
            aria-expanded={activePanel === panelId}
            aria-haspopup="true"
        >
            <span className="booking__trigger-label">
                {label}
                <ChevronIcon />
            </span>
            <span className="booking__trigger-value">{value}</span>
        </button>

        {activePanel === panelId && (
            <div className={`booking__panel ${panelClassName}`.trim()}>
                {children}
            </div>
        )}
    </div>
);


function formatDate(date: Date | undefined): string {
    return date ? date.toLocaleDateString() : 'Select date';
}

function pluralise(count: number, word: string): string {
    return `${count} ${word}${count !== 1 ? 's' : ''}`;
}

function loadSuiteFromSession(): Suite | null {
    try {
        const raw = sessionStorage.getItem('selected-suite');
        return raw ? (JSON.parse(raw) as Suite) : null;
    } catch {
        return null;
    }
}

function saveSuiteToSession(suite: Suite): void {
    try {
        sessionStorage.setItem('selected-suite', JSON.stringify(suite));
    } catch {
    }
}


const BookingBar: React.FC = () => {
    const [activePanel, setActivePanel] = React.useState<ActivePanel>(null);
    const [rooms, setRooms] = React.useState<number>(1);
    const [adults, setAdults] = React.useState<number>(1);
    const [dateRange, setDateRange] = React.useState<DateRange | undefined>();
    const [selected, setSelected] = React.useState<Suite | null>(null);
    const [highlight, setHighlight] = React.useState(false);

    React.useEffect(() => {
        setSelected(loadSuiteFromSession());

        const handlePreselect = (e: Event) => {
            const suite = (e as CustomEvent<Suite>).detail;
            setSelected(suite);
            saveSuiteToSession(suite);
            setActivePanel('checkin');
        };

        const handleHighlight = () => {
            setHighlight(true);
            const id = setTimeout(() => setHighlight(false), 2000);
            return () => clearTimeout(id); // not reachable but satisfies lint
        };

        window.addEventListener('preselect-suite', handlePreselect);
        window.addEventListener('highlight-booking', handleHighlight);

        return () => {
            window.removeEventListener('preselect-suite', handlePreselect);
            window.removeEventListener('highlight-booking', handleHighlight);
        };
    }, []);

    React.useEffect(() => {
        window.dispatchEvent(
            new CustomEvent('booking-panel-change', {
                detail: { open: activePanel !== null },
            }),
        );
    }, [activePanel]);


    const togglePanel = React.useCallback((id: ActivePanel) => {
        setActivePanel((prev) => (prev === id ? null : id));
    }, []);


    const handleDateSelect = React.useCallback(
        (range: DateRange | undefined, source: 'checkin' | 'checkout') => {
            if (
                range?.from &&
                range?.to &&
                range.from.getTime() === range.to.getTime()
            ) {
                setDateRange({ from: range.from, to: undefined });
                if (source === 'checkin') setActivePanel('checkout');
                return;
            }

            setDateRange(range);

            if (range?.from && range?.to) {
                setActivePanel(null);
            }
        },
        [],
    );

    const handleBookNow = React.useCallback(() => {
        if (!selected) {
            setActivePanel('room');
            return;
        }

        if (!dateRange?.from || !dateRange?.to) {
            setActivePanel('checkin');
            return;
        }

        const bookingData = {
            suite: selected,
            checkIn: dateRange.from,
            checkOut: dateRange.to,
            rooms,
            adults,
        };

        try {
            sessionStorage.setItem('booking-data', JSON.stringify(bookingData));
        } catch {
        }

        window.location.href = '/checkout';
    }, [dateRange, selected, rooms, adults]);


    const roomTypeValue = selected?.name ?? 'Select room';
    const checkInValue = formatDate(dateRange?.from);
    const checkOutValue = formatDate(dateRange?.to);
    const guestsValue = `${pluralise(rooms, 'room')}, ${pluralise(adults, 'adult')}`;


    return (
        <div className={`booking__bar${highlight ? ' is-highlighted' : ''}`}>

            <BookingSection
                label="Room Type"
                value={roomTypeValue}
                panelId="room"
                activePanel={activePanel}
                onToggle={togglePanel}
            >
                <SuiteSelectModal
                    selected={selected}
                    onSelect={(room:any) => {
                        setSelected(room as Suite);
                        setActivePanel(null);
                    }}
                />
            </BookingSection>

            <div className="booking__divider" aria-hidden="true" />

            <BookingSection
                label="Check in"
                value={checkInValue}
                panelId="checkin"
                activePanel={activePanel}
                onToggle={togglePanel}
            >
                <MyDatePicker
                    selected={dateRange}
                    onSelect={(range: any) => handleDateSelect(range, 'checkin')}
                />
            </BookingSection>

            <div className="booking__divider" aria-hidden="true" />

            <BookingSection
                label="Check out"
                value={checkOutValue}
                panelId="checkout"
                activePanel={activePanel}
                onToggle={(id) => {
                    // Prevent opening checkout before a check-in date is chosen
                    if (!dateRange?.from) {
                        setActivePanel('checkin');
                        return;
                    }
                    togglePanel(id);
                }}
            >
                <MyDatePicker
                    selected={dateRange}
                    onSelect={(range:any) => handleDateSelect(range, 'checkout')}
                />
            </BookingSection>

            <div className="booking__divider" aria-hidden="true" />

            <BookingSection
                label="Guests"
                value={guestsValue}
                panelId="guests"
                activePanel={activePanel}
                onToggle={togglePanel}
                panelClassName="guest__panel"
            >
                <GuestModal
                    rooms={rooms}
                    adults={adults}
                    onChangeRooms={setRooms}
                    onChangeAdults={setAdults}
                />
            </BookingSection>

            <button className="booking__button" onClick={handleBookNow}>
                Book Now
            </button>
        </div>
    );
};

export default BookingBar;