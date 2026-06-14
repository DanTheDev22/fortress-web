import "./button-glass.scss";

const ButtonGlass = () => {
    return (
<a  className="header__button button-glass"
    onClick={ () => {
        const bookingBar = document.querySelector('.booking__bar') as HTMLElement | null;

        if (!bookingBar) return;

        bookingBar.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

        const event = new CustomEvent('highlight-booking');
        window.dispatchEvent(event);

    }}
>
    Book now
</a>
    );
    };

export default ButtonGlass;