import { FC } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

type Event = {
    year: number;
    text: string;
};

type SliderProps = {
    events: Event[];
};

const Slider: FC<SliderProps> = ({ events }) => {
    return (
        <div className="slider">
            <Swiper
                modules={[Navigation]}
                spaceBetween={10}
                slidesPerView={3}
                navigation
                loop={false}
                style={{ padding: "0 50px" }}
            >
                {events.map((event, index) => (
                    <SwiperSlide key={index}>
                        <div className="slider__item">
                            <div className="slider__year">{event.year}</div>
                            <div className="slider__text">{event.text}</div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Slider;
